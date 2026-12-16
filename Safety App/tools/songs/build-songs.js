#!/usr/bin/env node
/* ==========================================================================
   Hero Jukebox audio builder
   For each song in js/songs-data.js, at two speeds (normal + "slower",
   about 80%):
     1. builds the timeline with js/song-core.js (the same code the page uses
        for the bouncing ball, so the words land exactly on the notes)
     2. writes MIDI for the BAND (bass, guitar strum, drums, piano, and a
        glockenspiel that carries the tune in the intro/gaps/outro) and the
        TUNE (flute + soft glockenspiel on the sung melody, per language)
     3. renders them with FluidSynth + the GeneralUser GS soundfont
     4. makes the SINGING VOICE and mixes it over the tune into one LEAD stem.
        Singer per language (SINGERS below, or song.singer = { en: 'kokoro' }):
          'chiaki'  tools/songs/sing_ds.py: the CHiAKi DiffSinger voicebank
                    sings the notes in the melody's own octave (credit
                    "Vocal: CHiAKi (DiffSinger)"; about 3-4 min per version)
          'kokoro'  tools/songs/sing.py: Kokoro TTS words re-pitched onto the
                    melody, an octave below the flute (song.voiceOctave)
     5. levels everything with ONE shared gain (so the page can mix the
        stems) and encodes audio/songs/<id>/band[-slow].mp3 and
        lead-<lang>[-slow].mp3

   Usage:  node tools/songs/build-songs.js [song-id ...]   (default: all)
           node tools/songs/build-songs.js --check [song-id ...]  (pronunciation only, no audio)
   Needs:  FluidSynth + GeneralUser-GS.sf2 in ~/.cache/fluidsynth (see
           FLUID / SF2 below; override with env FLUIDSYNTH / SOUNDFONT),
           ffmpeg on PATH, and for the voice: system Python with
           kokoro-onnx installed to ~/.cache/kokoro/pkgs
           (python -m pip install --target ~/.cache/kokoro/pkgs kokoro-onnx soundfile)
           plus the model in ~/.cache/kokoro/model (kokoro-v1.0.onnx,
           voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx releases).
           CHiAKi: onnxruntime + numpy in the same package dir, and the voicebank
           (huggingface.co/chiakic/chiaki-diffsinger) in ~/.cache/singing/chiaki/vb/Chiaki
           (override with env CHIAKI_BANK). Never commit the voicebank.
   ========================================================================== */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const os = require('os');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const HOME = os.homedir();
const FLUID = process.env.FLUIDSYNTH || path.join(HOME, '.cache/fluidsynth/fs/fluidsynth-v2.6.3-win10-x64-cpp11/bin/fluidsynth.exe');
const SF2 = process.env.SOUNDFONT || path.join(HOME, '.cache/fluidsynth/GeneralUser-GS.sf2');
const WORK = path.join(os.tmpdir(), 'hero-jukebox-build');
const LANGS = ['en', 'es'];

// ---- load the shared song code ------------------------------------------
const ctx = vm.createContext({ console });
for (const f of ['js/song-tunes.js', 'js/songs-data.js', 'js/songs-lessons.js', 'js/song-core.js']){
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
}
vm.runInContext('this.__ = { SONG_TUNES, SONG_CHORDS, SONGS, songTimeline };', ctx);
const { SONG_TUNES, SONG_CHORDS, SONGS, songTimeline } = ctx.__;

// ---- tiny deterministic random (humanizing) -------------------------------
function rng(seed){ let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

// ---- MIDI writer ------------------------------------------------------------
const PPQ = 480;
function vlq(n){ const b = [n & 0x7f]; while ((n >>= 7)) b.unshift((n & 0x7f) | 0x80); return b; }
function trackBytes(events){
  // events: { tick, data:[bytes] }; sorted, note-offs before note-ons at the same tick
  events.sort((a, b) => a.tick - b.tick || a.order - b.order);
  const out = []; let last = 0;
  events.forEach(e => { out.push(...vlq(Math.max(0, e.tick - last)), ...e.data); last = Math.max(last, e.tick); });
  out.push(0, 0xff, 0x2f, 0);
  const len = out.length;
  return [0x4d, 0x54, 0x72, 0x6b, (len >>> 24) & 255, (len >>> 16) & 255, (len >>> 8) & 255, len & 255, ...out];
}
function midiFile(tracks){
  const head = [0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 1, 0, tracks.length, (PPQ >> 8) & 255, PPQ & 255];
  return Buffer.from([...head, ...tracks.flatMap(trackBytes)]);
}
class Part {
  constructor(ch, program, opts){
    this.ch = ch; this.ev = [];
    if (program != null) this.ev.push({ tick: 0, order: 0, data: [0xc0 | ch, program] });
    const o = opts || {};
    // CC7 volume, CC10 pan, CC91 reverb send, CC93 chorus send
    [[7, o.vol == null ? 100 : o.vol], [10, o.pan == null ? 64 : o.pan], [91, o.rev == null ? 40 : o.rev], [93, o.cho || 0]]
      .forEach(([cc, v]) => this.ev.push({ tick: 0, order: 0, data: [0xb0 | ch, cc, v] }));
  }
  note(beat, beats, pitch, vel, jitterTicks){
    const t0 = Math.max(0, Math.round(beat * PPQ + (jitterTicks || 0)));
    const t1 = Math.max(t0 + 1, Math.round((beat + beats) * PPQ));
    const v = Math.max(1, Math.min(127, Math.round(vel)));
    this.ev.push({ tick: t0, order: 2, data: [0x90 | this.ch, pitch, v] });
    this.ev.push({ tick: t1, order: 1, data: [0x80 | this.ch, pitch, 0] });
  }
}
function tempoTrack(bpm){
  const us = Math.round(60000000 / bpm);
  return [{ tick: 0, order: 0, data: [0xff, 0x51, 3, (us >> 16) & 255, (us >> 8) & 255, us & 255] },
    { tick: 0, order: 0, data: [0xff, 0x58, 4, 4, 2, 24, 8] }];
}

// ---- arrangement ---------------------------------------------------------------
const GM = { flute: 73, glock: 9, steelGtr: 25, nylonGtr: 24, acBass: 32, piano: 0, marimba: 12 };
const DR = { kick: 36, side: 37, snare: 38, clap: 39, hatC: 42, hatP: 44, tomLo: 45, tomMid: 47, tomHi: 50, crash: 49, tamb: 54, shaker: 70, wood: 76 };

function chordPitches(sym, low, high){
  const c = SONG_CHORDS[sym];
  if (!c) throw new Error('Unknown chord ' + sym);
  const [root, ivs] = c, pcs = ivs.map(i => (root + i) % 12), out = [];
  for (let p = low; p <= high; p++) if (pcs.includes(p % 12)) out.push(p);
  return out;
}
const chordRoot = (sym) => SONG_CHORDS[sym][0];

function buildBand(T, seed){
  const r = rng(seed);
  const hum = (n) => (r() - 0.5) * 2 * n;
  const bass = new Part(0, GM.acBass, { vol: 104, pan: 60, rev: 20 });
  const gtr = new Part(1, GM.steelGtr, { vol: 82, pan: 44, rev: 50, cho: 30 });
  const keys = new Part(2, GM.piano, { vol: 58, pan: 84, rev: 55 });
  const glock = new Part(3, GM.glock, { vol: 84, pan: 76, rev: 70 });
  const drums = new Part(9, null, { vol: 96, rev: 30 });
  const bpb = T.beatsPerBar;
  const partAt = (b) => T.parts.find(p => b >= p.b0 && b < p.b1) || T.parts[T.parts.length - 1];

  // Bass: root on 1, fifth on 3 (root again for short chords), little walk-up into a new chord.
  T.chords.forEach((c, i) => {
    const root = 36 + ((chordRoot(c.c) - 36 % 12 + 12) % 12); // C2..B2
    const r2 = root < 40 ? root + 12 : root;                     // keep it out of the mud
    const fifth = r2 + 7 > 55 ? r2 - 5 : r2 + 7;
    const kind = partAt(c.b).kind;
    if (kind === 'end'){ bass.note(c.b, c.d - 0.1, r2, 100); return; }
    if (c.d >= 4){
      bass.note(c.b, 1.6, r2, 100 + hum(6), hum(4));
      bass.note(c.b + 2, 1.4, fifth, 88 + hum(6), hum(4));
      const next = T.chords[i + 1];
      if (next && next.c !== c.c) bass.note(c.b + 3.5, 0.45, fifth + (fifth > r2 ? 2 : -2), 76, hum(4));
    } else if (c.d >= 2){
      bass.note(c.b, c.d * 0.8, r2, 98 + hum(6), hum(4));
    } else {
      bass.note(c.b, c.d * 0.85, r2, 92 + hum(6), hum(4));
    }
  });

  // Guitar: a bouncy down-down-up-up-down-up strum on every beat group.
  // (3/4 tunes get an oom-pah-pah waltz strum instead)
  const STRUM = bpb === 3
    ? [[0, 'D', 92], [1, 'D', 66], [1.5, 'U', 54], [2, 'D', 68], [2.5, 'U', 54]]
    : [[0, 'D', 92], [1, 'D', 78], [1.5, 'U', 62], [2.5, 'U', 66], [3, 'D', 80], [3.5, 'U', 60]];
  T.chords.forEach(c => {
    const kind = partAt(c.b).kind;
    const voicing = chordPitches(c.c, 52, 67).slice(-5); // E3..G4
    if (kind === 'end' || kind === 'count'){
      // one big ringing strum (count bar: just a muted pulse on the beat)
      if (kind === 'end') voicing.forEach((p, k) => gtr.note(c.b, c.d, p, 92 - k * 3, k * 14));
      else for (let q = 0; q < c.d; q++) voicing.slice(-3).forEach((p, k) => gtr.note(c.b + q, 0.18, p, 56, k * 8));
      return;
    }
    const barStart = Math.floor(c.b / bpb + 1e-6) * bpb;
    STRUM.forEach(([off, dir, vel]) => {
      const at = barStart + off;
      if (at < c.b - 1e-6 || at >= c.b + c.d - 1e-6) return;
      const next = STRUM.find(s => barStart + s[0] > at + 1e-6);
      const len = Math.min((next ? barStart + next[0] : barStart + bpb) - at, c.b + c.d - at) - 0.04;
      const strings = dir === 'D' ? voicing : voicing.slice(-3).reverse();
      strings.forEach((p, k) => gtr.note(at, len, p, vel + hum(5) - k * 2, k * 10 + hum(3)));
    });
  });

  // Soft piano pads on beat 1 of each chord (adds warmth under the strum).
  T.chords.forEach(c => {
    const kind = partAt(c.b).kind;
    if (kind === 'count') return;
    chordPitches(c.c, 60, 76).slice(0, 3).forEach((p, k) => keys.note(c.b, Math.min(c.d, 4) - 0.1, p, 50 + hum(4), k * 6));
  });

  // Glockenspiel carries the tune whenever nobody is singing.
  T.inst.forEach(n => glock.note(n.b, Math.min(n.d, 1) * 0.9, n.m + 12, 92 + hum(6), hum(3)));
  // ...and a little sparkle answer in each gap.
  T.parts.filter(p => p.kind === 'gap').forEach(p => {
    const top = chordPitches(T.chords.find(c => c.b >= p.b0 - 1e-6).c, 72, 86);
    [0, 0.5, 1, 1.5].forEach((o, k) => glock.note(p.b0 + o, 0.45, top[k % top.length], 80 - k * 4));
  });

  // Drums: kick on 1 & 3, claps on 2 & 4, a soft shaker on the eighths;
  // tambourine joins on the chorus lines; crashes mark each new verse.
  for (let bar = 0; bar * bpb < T.totalBeats; bar++){
    const b0 = bar * bpb, part = partAt(b0), kind = part.kind;
    if (kind === 'count'){
      for (let q = 0; q < bpb; q++) drums.note(b0 + q, 0.2, DR.side, q === 0 ? 100 : 84);
      continue;
    }
    if (kind === 'end'){ drums.note(b0, 2, DR.crash, 104); drums.note(b0, 0.5, DR.kick, 112); break; }
    const line = T.lines.find(l => b0 >= l.b0 && b0 < l.b1);
    const chorus = line && line.li >= 6;
    const isGap = kind === 'gap';
    for (let q = 0; q < bpb; q++){
      const at = b0 + q;
      if (bpb === 3){
        // waltz: kick on 1, soft claps on 2 and 3
        if (q === 0) drums.note(at, 0.3, DR.kick, 104 + hum(5), hum(3));
        else if (!isGap) drums.note(at, 0.3, DR.clap, 70 + hum(6), hum(4));
      } else {
        if (q % 2 === 0 && !(isGap && q === 2)) drums.note(at, 0.3, DR.kick, (q === 0 ? 104 : 92) + hum(5), hum(3));
        if (q % 2 === 1 && !isGap) drums.note(at, 0.3, DR.clap, 84 + hum(6), hum(4));
      }
      drums.note(at, 0.2, DR.shaker, 50 + hum(6), hum(4));
      drums.note(at + 0.5, 0.2, DR.shaker, 36 + hum(6), hum(4));
      if (chorus) drums.note(at + 0.5, 0.2, DR.tamb, 54 + hum(6), hum(4));
    }
    if (isGap){ // tom fill into the next verse
      [[bpb - 2, DR.tomHi], [bpb - 1.5, DR.tomHi], [bpb - 1, DR.tomMid], [bpb - 0.5, DR.tomLo]].forEach(([o, n], k) => drums.note(b0 + o, 0.3, n, 88 + k * 4));
    }
    if (part.b0 === b0 && (kind === 'verse' || kind === 'outro')) drums.note(b0, 1.5, DR.crash, kind === 'verse' && part.verse === 0 ? 96 : 84);
  }

  const tempo = tempoTrack(T.bpm);
  return midiFile([tempo, bass.ev, gtr.ev, keys.ev, glock.ev, drums.ev]);
}

function buildTune(T, seed){
  const r = rng(seed);
  const hum = (n) => (r() - 0.5) * 2 * n;
  const flute = new Part(0, GM.flute, { vol: 110, pan: 64, rev: 60 });
  const glock = new Part(1, GM.glock, { vol: 64, pan: 64, rev: 60 });
  T.notes.forEach((n, i) => {
    const prev = T.notes[i - 1];
    // slightly shorter notes so repeated pitches re-articulate like syllables
    const len = Math.max(0.12, n.d - (n.d <= 0.5 ? 0.06 : 0.1));
    const accent = (Math.abs(n.b % T.beatsPerBar) < 1e-6) ? 8 : 0;
    flute.note(n.b, len, n.m, 92 + accent + hum(5), hum(3));
    if (!prev || prev.m !== n.m || n.d >= 1) glock.note(n.b, Math.min(len, 0.6), n.m + 12, 70 + accent + hum(5), hum(3));
    else glock.note(n.b, Math.min(len, 0.4), n.m + 12, 58 + hum(4), hum(3));
  });
  return midiFile([tempoTrack(T.bpm), flute.ev, glock.ev]);
}

// ---- render + encode -------------------------------------------------------------
function render(mid, wav){
  execFileSync(FLUID, ['-ni', '-q', '-g', '0.55', '-r', '44100', '-o', 'synth.reverb.room-size=0.45', '-o', 'synth.reverb.level=0.6', '-F', wav, SF2, mid], { stdio: 'pipe' });
}
function maxVolume(inputs){
  const args = ['-hide_banner', '-nostats'];
  inputs.forEach(f => args.push('-i', f));
  args.push('-filter_complex', `amix=inputs=${inputs.length}:normalize=0,volumedetect`, '-f', 'null', '-');
  const txt = require('child_process').spawnSync('ffmpeg', args, { encoding: 'utf8' }).stderr || '';
  const m = txt.match(/max_volume:\s*(-?[\d.]+) dB/);
  const mean = txt.match(/mean_volume:\s*(-?[\d.]+) dB/);
  return { max: m ? parseFloat(m[1]) : 0, mean: mean ? parseFloat(mean[1]) : -20 };
}
function encode(wav, mp3, gainDb, seconds, mono){
  execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', wav, '-t', seconds.toFixed(2),
    '-af', `volume=${gainDb.toFixed(2)}dB,afade=t=out:st=${(seconds - 1.2).toFixed(2)}:d=1.2`,
    '-ac', mono ? '1' : '2', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', mono ? '56k' : '96k', mp3], { stdio: 'pipe' });
}

// ---- the singing voice (tools/songs/sing.py) ----------------------------------------
const VOICES = { en: { voice: 'af_heart', espeak: 'en-us' }, es: { voice: 'ef_dora', espeak: 'es' } };
const PY = process.env.SONG_PYTHON || 'python';
const KOKORO_PKGS = process.env.KOKORO_PKGS || path.join(HOME, '.cache/kokoro/pkgs');
const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

// What the TTS should say for a lyric word said on its own.
function sayWord(text, lang){
  let w = text.replace(/[“”"¿¡?!,.:;…]/g, '').trim();
  if (lang === 'en'){
    if (w !== 'I') w = w.toLowerCase();
    w = w.replace(/’/g, "'").replace(/^grown-up$/, 'grown up');
    if (w === 'a') w = 'uh';
    if (w === 'the') w = 'thuh';
  } else {
    w = w.toLowerCase().replace(/(^| )y( |$)/g, '$1i$2');
  }
  return w;
}

// One job per language: every word, its syllables and their notes at both speeds.
function voiceJob(song, lang, timelines, dir){
  const oct = song.voiceOctave == null ? -1 : song.voiceOctave;
  const words = [];
  const T = timelines.normal, S = timelines.slow;
  const secs = (TL, b) => b * 60 / TL.bpm;
  let cur = null;
  T.syl.forEach((syl, i) => {
    if (!cur) cur = { text: '', syls: [] };
    cur.text += syl.text;
    const notesOf = (TL) => {
      const s2 = TL.syl[i];
      return TL.notes.filter(n => n.b >= s2.b - 1e-6 && n.b < s2.b + s2.d - 1e-6)
        .map(n => [+secs(TL, n.b).toFixed(4), +secs(TL, n.d).toFixed(4), +midiHz(n.m + 12 * oct).toFixed(2)]);
    };
    cur.syls.push({ text: syl.text.replace(/[^\p{L}' ]/gu, ''), normal: notesOf(T), slow: notesOf(S) });
    if (syl.wordEnd){ cur.say = sayWord(cur.text, lang); delete cur.text; words.push(cur); cur = null; }
  });
  const job = {
    lang, ...VOICES[lang], words,
    out: { normal: path.join(dir, `voice-${lang}.wav`), slow: path.join(dir, `voice-${lang}-slow.wav`) },
    length: { normal: secs(T, T.totalBeats) + 2, slow: secs(S, S.totalBeats) + 2 },
  };
  const jp = path.join(dir, `voice-${lang}.json`);
  fs.writeFileSync(jp, JSON.stringify(job));
  return jp;
}
function sing(jobPath){
  execFileSync(PY, [path.join(__dirname, 'sing.py'), jobPath], { stdio: 'inherit', env: { ...process.env, PYTHONPATH: KOKORO_PKGS } });
}
// ---- the CHiAKi DiffSinger voice (tools/songs/sing_ds.py) ----------------------------
const SINGERS = { en: 'chiaki', es: 'chiaki' };
const CHIAKI_BANK = process.env.CHIAKI_BANK || path.join(HOME, '.cache/singing/chiaki/vb/Chiaki');
const singerFor = (song, lang) => (song.singer && song.singer[lang]) || SINGERS[lang];
// The song's timeline (the page's own songTimeline) as seconds + MIDI notes per syllable.
function writeTimeline(song, TL, dir){
  const res = { id: song.id, langs: {} };
  LANGS.forEach(lang => {
    res.langs[lang] = {};
    ['normal', 'slow'].forEach(sp => {
      const T = TL[sp][lang], secs = (b) => b * 60 / T.bpm;
      res.langs[lang][sp] = {
        bpm: T.bpm, total: secs(T.totalBeats),
        syl: T.syl.map(s => ({ text: s.text, wordEnd: s.wordEnd, line: s.line,
          notes: T.notes.filter(n => n.b >= s.b - 1e-6 && n.b < s.b + s.d - 1e-6).map(n => [+secs(n.b).toFixed(5), +secs(n.d).toFixed(5), n.m]) })),
        lines: T.lines.map(l => ({ t0: secs(l.b0), t1: secs(l.b1), text: l.text, syl: l.syl })),
      };
    });
  });
  const p = path.join(dir, 'timeline.json');
  fs.writeFileSync(p, JSON.stringify(res));
  return p;
}
// --check: can the singer pronounce every line? (no models, no audio)
function checkSinging(song){
  const dir = path.join(WORK, song.id); fs.mkdirSync(dir, { recursive: true });
  const TL = { normal: Object.fromEntries(LANGS.map(l => [l, songTimeline(song, l, { slow: false })])) };
  TL.slow = Object.fromEntries(LANGS.map(l => [l, songTimeline(song, l, { slow: true })]));
  const tlPath = writeTimeline(song, TL, dir);
  let ok = true;
  LANGS.filter(l => singerFor(song, l) === 'chiaki').forEach(l => {
    try {
      execFileSync(PY, [path.join(__dirname, 'sing_ds.py'), CHIAKI_BANK, tlPath, l, 'normal', path.join(dir, 'check.wav'), '--check'],
        { stdio: ['ignore', 'inherit', 'inherit'], env: { ...process.env, PYTHONPATH: KOKORO_PKGS } });
    } catch (e) { ok = false; }
  });
  console.log(`${ok ? '✓' : '✗'} ${song.id} singing`);
  return ok;
}
function singChiaki(tlPath, lang, speed, out){
  const t = Date.now();
  execFileSync(PY, [path.join(__dirname, 'sing_ds.py'), CHIAKI_BANK, tlPath, lang, speed, out],
    { stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, PYTHONPATH: KOKORO_PKGS } });
  console.log(`  CHiAKi ${lang} ${speed}: ${((Date.now() - t) / 1000).toFixed(0)} s`);
}

// lead stem = singing voice (a little room reverb) + the flute/glockenspiel tune under it
function mixLead(voiceWav, tuneWav, out){
  execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', voiceWav, '-i', tuneWav, '-filter_complex',
    '[0:a]aresample=44100,highpass=f=90,aecho=0.8:0.55:40|85:0.2|0.1[v];[1:a]pan=mono|c0=0.5*c0+0.5*c1[t];[v][t]amix=inputs=2:weights=1 0.42:normalize=0',
    '-ac', '1', out], { stdio: 'pipe' });
}

function buildSong(song){
  const dir = path.join(WORK, song.id); fs.mkdirSync(dir, { recursive: true });
  const outDir = path.join(ROOT, 'audio', 'songs', song.id); fs.mkdirSync(outDir, { recursive: true });
  const seed = [...song.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const SPEEDS = { normal: '', slow: '-slow' };
  const TL = {};   // TL[speed][lang]
  Object.keys(SPEEDS).forEach(sp => {
    TL[sp] = Object.fromEntries(LANGS.map(l => [l, songTimeline(song, l, { slow: sp === 'slow' })]));
    LANGS.forEach(l => { if (TL[sp][l].totalBeats !== TL[sp].en.totalBeats) throw new Error(`${song.id}: ${l} timeline length differs`); });
  });
  // the singer (slow + normal from the same recorded words)
  const tlPath = writeTimeline(song, TL, dir);
  LANGS.forEach(l => {
    if (singerFor(song, l) === 'chiaki'){
      if (!fs.existsSync(CHIAKI_BANK)) throw new Error('CHiAKi voicebank not found at ' + CHIAKI_BANK);
      Object.entries(SPEEDS).forEach(([sp, suf]) => singChiaki(tlPath, l, sp, path.join(dir, `voice-${l}${suf}.wav`)));
    } else {
      sing(voiceJob(song, l, { normal: TL.normal[l], slow: TL.slow[l] }, dir));
    }
  });
  const pairs = [];
  Object.entries(SPEEDS).forEach(([sp, suf]) => {
    const T = TL[sp].en;
    fs.writeFileSync(path.join(dir, `band${suf}.mid`), buildBand(T, seed));
    render(path.join(dir, `band${suf}.mid`), path.join(dir, `band${suf}.wav`));
    LANGS.forEach(l => {
      fs.writeFileSync(path.join(dir, `tune-${l}${suf}.mid`), buildTune(TL[sp][l], seed + 1));
      render(path.join(dir, `tune-${l}${suf}.mid`), path.join(dir, `tune-${l}${suf}.wav`));
      mixLead(path.join(dir, `voice-${l}${suf}.wav`), path.join(dir, `tune-${l}${suf}.wav`), path.join(dir, `lead-${l}${suf}.wav`));
      pairs.push({ sp, suf, l, seconds: T.totalBeats * 60 / T.bpm + 2.0 });
    });
  });
  // one shared gain for every file of the song: loudest full mix peaks at -1.5 dBFS
  const peaks = pairs.map(p => maxVolume([path.join(dir, `band${p.suf}.wav`), path.join(dir, `lead-${p.l}${p.suf}.wav`)]));
  const gain = -1.5 - Math.max(...peaks.map(p => p.max));
  fs.readdirSync(outDir).forEach(f => fs.unlinkSync(path.join(outDir, f)));   // drop files from older layouts
  Object.entries(SPEEDS).forEach(([sp, suf]) => {
    const seconds = pairs.find(p => p.sp === sp).seconds;
    encode(path.join(dir, `band${suf}.wav`), path.join(outDir, `band${suf}.mp3`), gain, seconds);
    LANGS.forEach(l => encode(path.join(dir, `lead-${l}${suf}.wav`), path.join(outDir, `lead-${l}${suf}.mp3`), gain, seconds, true));
  });
  const size = fs.readdirSync(outDir).reduce((s, f) => s + fs.statSync(path.join(outDir, f)).size, 0);
  console.log(`${song.id}: gain ${gain.toFixed(1)} dB, mean ${peaks[0].mean} dB, ${(size / 1024).toFixed(0)} KB`);
}

if (!fs.existsSync(FLUID)) { console.error('FluidSynth not found at ' + FLUID); process.exit(1); }
if (!fs.existsSync(SF2)) { console.error('Soundfont not found at ' + SF2); process.exit(1); }
const args = process.argv.slice(2);
const CHECK = args.includes('--check');
const want = args.filter(a => !a.startsWith('--'));
const chosen = SONGS.filter(s => !want.length || want.includes(s.id));
if (CHECK) {
  const bad = chosen.filter(s => !checkSinging(s));
  if (bad.length) { console.log(`${bad.length} song(s) can't be sung yet`); process.exitCode = 1; }
} else {
  // check pronunciations first so a song never stops halfway through a render
  chosen.forEach(s => { if (!checkSinging(s)) throw new Error(`${s.id}: fix the words above first (tools/songs/en_lexicon.py OVERRIDES)`); buildSong(s); });
}
