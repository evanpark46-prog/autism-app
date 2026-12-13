/* ==========================================================================
   Safety Superheroes — Hero Jukebox: song timeline
   Turns a song (js/songs-data.js) + its tune (js/song-tunes.js) into one
   timeline, measured in beats:
     notes    the sung melody, after fitting this language's syllables
     inst     tune notes the band plays in the intro / gaps / outro
     chords   the harmony for the whole song
     syl      every sung syllable with its time (for the bouncing ball)
     lines    every sung line (text split into words + syllables, picture)
     parts    intro / count / verse / gap / outro sections
   The SAME function runs in the browser (karaoke timing) and in Node
   (tools/songs/build-songs.js writes the MIDI from it), so the words always
   land exactly on the recorded notes.
   ========================================================================== */

// "Some|one" -> syllables. Returns [{ text, hold, split, wordEnd }].
function songParseLine(text){
  const out = [];
  text.trim().split(/\s+/).forEach(word => {
    const parts = word.split('|');
    parts.forEach((p, i) => {
      let hold = 0, split = false;
      while (/[~+]$/.test(p)){
        if (p.endsWith('~')) hold++; else split = true;
        p = p.slice(0, -1);
      }
      out.push({ text: p.replace(/_/g, ' '), hold, split, wordEnd: i === parts.length - 1 });
    });
  });
  return out;
}

function songLineBeats(line){ return line.notes.reduce((s, n) => s + n[1], 0); }

// opts.slow: the slower version (about 80% speed) for learners who need more time.
function songBpm(song, slow){
  const base = song.bpm || SONG_TUNES[song.tune].bpm;
  return slow ? (song.slowBpm || Math.round(base * 0.8)) : base;
}

function songTimeline(song, lang, opts){
  const tune = SONG_TUNES[song.tune];
  if (!tune) throw new Error(`Unknown tune "${song.tune}" in song ${song.id}`);
  const bpb = tune.beatsPerBar || 4;
  const T = { id: song.id, lang, slow: !!(opts && opts.slow), bpm: songBpm(song, opts && opts.slow), beatsPerBar: bpb, notes: [], inst: [], chords: [], syl: [], lines: [], parts: [] };
  let b = 0;

  const addChords = (line, at) => { let c = at; line.chords.forEach(([sym, d]) => { T.chords.push({ b: c, d, c: sym }); c += d; }); };
  const instrumental = (idxs, kind) => {
    T.parts.push({ kind, b0: b });
    idxs.forEach(li => {
      const line = tune.lines[li];
      let nb = b;
      line.notes.forEach(([m, d]) => { T.inst.push({ b: nb, d, m }); nb += d; });
      addChords(line, b);
      b += songLineBeats(line);
    });
  };

  // Intro: the band plays the tune's last lines, then one count-in bar.
  instrumental(tune.intro || [], 'intro');
  T.parts.push({ kind: 'count', b0: b });
  T.chords.push({ b, d: bpb, c: tune.lines[0].chords[0][0] });
  b += bpb;

  song.verses.forEach((verse, vi) => {
    const words = verse[lang] || verse.en;
    const pics = (verse.picsByLang && verse.picsByLang[lang]) || verse.pics || [];
    if (words.length !== tune.lines.length) throw new Error(`${song.id} verse ${vi + 1} (${lang}) has ${words.length} lines; the tune has ${tune.lines.length}`);
    T.parts.push({ kind: 'verse', b0: b, verse: vi });
    let pic = null;
    words.forEach((text, li) => {
      const line = tune.lines[li];
      const syls = songParseLine(text);
      const lineStart = b;
      let ni = 0, nb = b, half = null;
      const first = T.syl.length;
      syls.forEach((s, si) => {
        let slot;
        if (half){ slot = half; half = null; }
        else {
          const n = line.notes[ni++];
          if (!n) throw new Error(`${song.id} verse ${vi + 1} line ${li + 1} (${lang}) "${text}": too many syllables`);
          if (s.split){
            slot = { b: nb, d: n[1] / 2, m: n[0] };
            half = { b: nb + n[1] / 2, d: n[1] / 2, m: n[0] };
          } else {
            slot = { b: nb, d: n[1], m: n[0] };
          }
          nb += n[1];
        }
        T.notes.push({ b: slot.b, d: slot.d, m: slot.m });
        let d = slot.d;
        for (let h = 0; h < s.hold; h++){
          const n = line.notes[ni++];
          if (!n) throw new Error(`${song.id} verse ${vi + 1} line ${li + 1} (${lang}) "${text}": a ~ runs past the end of the line`);
          T.notes.push({ b: nb, d: n[1], m: n[0] });
          d += n[1]; nb += n[1];
        }
        T.syl.push({ b: slot.b, d, text: s.text, wordEnd: s.wordEnd, line: T.lines.length, i: si });
      });
      if (half || ni !== line.notes.length){
        throw new Error(`${song.id} verse ${vi + 1} line ${li + 1} (${lang}) "${text}": ${syls.length} syllables don't fit the ${line.notes.length} notes`);
      }
      if (pics[li]) pic = pics[li];
      const hl = song.hl && song.hl[li] ? (song.hl[li][lang] || song.hl[li].en) : null;
      T.lines.push({ b0: lineStart, b1: lineStart + songLineBeats(line), verse: vi, li, text, pic, hl, syl: [first, T.syl.length] });
      addChords(line, lineStart);
      b = lineStart + songLineBeats(line);
    });
    if (vi < song.verses.length - 1 && tune.gapBeats){
      T.parts.push({ kind: 'gap', b0: b });
      T.chords.push({ b, d: tune.gapBeats, c: tune.lines[0].chords[0][0] });
      b += tune.gapBeats;
    }
  });

  instrumental(tune.outro || [], 'outro');
  // final held chord (one bar), then the end
  T.parts.push({ kind: 'end', b0: b });
  const last = tune.lines[tune.lines.length - 1].chords;
  T.chords.push({ b, d: bpb, c: last[last.length - 1][0] });
  b += bpb;
  T.totalBeats = b;
  T.parts.forEach((p, i) => { p.b1 = i + 1 < T.parts.length ? T.parts[i + 1].b0 : b; });
  return T;
}

// Display text for a line: syllables joined back into words.
function songLineText(T, line){
  let s = '';
  for (let i = line.syl[0]; i < line.syl[1]; i++){ s += T.syl[i].text + (T.syl[i].wordEnd ? ' ' : ''); }
  return s.trim();
}

if (typeof module !== 'undefined') module.exports = { songParseLine, songTimeline, songLineText, songBpm };
