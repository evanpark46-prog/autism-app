"""Hero Jukebox singing voice: sing the lead vocal with a DiffSinger voicebank (CHiAKi),
running the voicebank's ONNX models directly with onnxruntime on the CPU.
Called by build-songs.js for every language whose singer is 'chiaki' (about 3-4 min
per song version on a laptop CPU). Credit required in the app: "Vocal: CHiAKi (DiffSinger)".
Never commit the voicebank itself; only the rendered MP3s ship.

Setup (system Python; venv python.exe files are blocked on this machine):
  python -m pip install --target ~/.cache/kokoro/pkgs onnxruntime numpy
  voicebank: huggingface.co/chiakic/chiaki-diffsinger, unzipped to ~/.cache/singing/chiaki/vb/Chiaki
English pronunciations come from tools/songs/en_lexicon.py (eSpeak, split per sung syllable;
hand overrides there).

Pipeline per phrase (one song line = one phrase), the same chain OpenUtau runs:
  linguistic-dur + dur      -> phoneme durations (fitted so every vowel starts on its note)
  linguistic-pitch + pitch  -> a natural sung pitch curve (scoops, vibrato, transitions)
  linguistic-var + variance -> breathiness + tension curves
  acoustic (diffusion)      -> mel spectrogram
  vocoder (NSF-HiFiGAN)     -> 44.1 kHz waveform
Phrases are overlap-added onto the song timeline.

usage: python -I sing_ds.py <voicebank dir> <timeline.json> <lang> <normal|slow> <out.wav>
                            [--gender G] [--steps-ac N] [--expr E] [--octave K] [--lines a-b] [--level-db D]
timeline.json is written by build-songs.js from the app's own songTimeline().
"""
import json, os, sys, time, wave, unicodedata, argparse
import numpy as np
import onnxruntime as ort

SR, HOP = 44100, 512
FPS = SR / HOP

# ---------------------------------------------------------------- lexicons
# English: tools/songs/en_lexicon.py (eSpeak -> ARPAbet, one group per sung syllable)
from en_lexicon import lexicon_for, VOWELS as _EN_V
EN_VOWELS = {'aa', 'ae', 'ah', 'ao', 'aw', 'ax', 'ay', 'eh', 'er', 'ey', 'ih', 'iy', 'ow', 'oy', 'uh', 'uw'}

def strip_accents(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn' or c == '̃')

def es_syllable(text, prev):
    """Rule-based Spanish G2P for one sung syllable (Latin-American: seseo, yeismo).
    prev = previous phoneme in the phrase (for b/d/g -> B/D/G between vowels)."""
    s = unicodedata.normalize('NFC', text.lower())
    s = ''.join(ch for ch in s if ch.isalpha() or ch == ' ')
    s = s.replace('ñ', 'N')
    s = strip_accents(s).replace(' ', '')
    out, i = [], 0
    V = 'aeiou'
    def last(): return out[-1] if out else prev
    while i < len(s):
        c, n = s[i], s[i + 1] if i + 1 < len(s) else ''
        n2 = s[i + 2] if i + 2 < len(s) else ''
        after_vowel = last() in ('a', 'e', 'i', 'o', 'u', 'y', 'w', 'r', 'l', 's', 'B', 'D', 'G') and last() not in ('SP', None)
        if c == 'q' and n == 'u': out.append('k'); i += 2; continue
        if c == 'g' and n == 'u' and n2 in 'ei' and n2: out.append('G' if after_vowel else 'g'); i += 2; continue
        if c == 'c' and n == 'h': out.append('ch'); i += 2; continue
        if c == 'l' and n == 'l': out.append('y'); i += 2; continue
        if c == 'r' and n == 'r': out.append('rr'); i += 2; continue
        if c == 'c': out.append('s' if n in ('e', 'i') and n else 'k'); i += 1; continue
        if c == 'g': out.append('x' if n in ('e', 'i') and n else ('G' if after_vowel else 'g')); i += 1; continue
        if c in 'bv': out.append('B' if after_vowel else 'b'); i += 1; continue
        if c == 'd': out.append('D' if after_vowel and last() not in ('l', 'n') else 'd'); i += 1; continue
        if c == 'h': i += 1; continue
        if c == 'j': out.append('x'); i += 1; continue
        if c == 'z': out.append('s'); i += 1; continue
        if c == 'N': out.append('nJ'); i += 1; continue
        if c == 'x': out += ['k', 's']; i += 1; continue
        if c == 'r': out.append('rr' if (not out and prev in (None, 'SP', 'n', 'l', 's')) else 'r'); i += 1; continue
        if c == 'y': out.append('y' if n in V and n else 'i'); i += 1; continue
        out.append(c); i += 1
    # diphthongs: one nucleus per syllable; weak i/u next to it become glides y/w
    vidx = [k for k, p in enumerate(out) if p in ('a', 'e', 'i', 'o', 'u')]
    if len(vidx) > 1:
        strong = [k for k in vidx if out[k] in ('a', 'e', 'o')]
        nuc = strong[0] if strong else vidx[-1]
        for k in vidx:
            if k != nuc: out[k] = 'y' if out[k] == 'i' else 'w'
    if ES_PLAIN_BDG:   # fricative allophones B/D/G blur words when sung; plain b/d/g are clearer
        out = [{'B': 'b', 'D': 'd', 'G': 'g'}.get(p, p) for p in out]
    return out

ES_PLAIN_BDG = True
ES_VOWELS = {'a', 'e', 'i', 'o', 'u'}

def norm_en(text):
    t = text.lower().replace('’', "'").replace('-', '')
    return ''.join(ch for ch in t if ch.isalpha() or ch == "'").strip("'")

# ---------------------------------------------------------------- models
class Bank:
    def __init__(self, root):
        self.root = root
        so = ort.SessionOptions(); so.intra_op_num_threads = os.cpu_count() or 4
        so.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL
        load = lambda p: ort.InferenceSession(os.path.join(root, p), so, providers=['CPUExecutionProvider'])
        self.ling_dur, self.dur = load('files/linguistic-dur.onnx'), load('files/dur.onnx')
        self.ling_pitch, self.pitch = load('files/linguistic-pitch.onnx'), load('files/pitch.onnx')
        self.ling_var, self.var = load('files/linguistic-variance.onnx'), load('files/variance.onnx')
        self.acoustic = load('files/acoustic.onnx')
        voc = [f for f in os.listdir(os.path.join(root, 'dsvocoder')) if f.endswith('.onnx')][0]
        self.vocoder = load('dsvocoder/' + voc)
        self.ph = json.load(open(os.path.join(root, 'files/phonemes.json'), encoding='utf8'))
        self.ph_var = json.load(open(os.path.join(root, 'files/phonemes-variance.json'), encoding='utf8'))
        self.langs = json.load(open(os.path.join(root, 'files/languages.json'), encoding='utf8'))
        emb = lambda p: np.fromfile(os.path.join(root, p), dtype=np.float32)
        self.emb = {'ac': emb('embeds/chiaki.emb'), 'dur': emb('dsdur/embeds/chiaki.emb'),
                    'pitch': emb('dspitch/embeds/chiaki.emb'), 'var': emb('dsvariance/embeds/chiaki.emb')}

    def ids(self, syms, table):
        return np.array([[table[s] for s in syms]], dtype=np.int64)
    def lang_ids(self, syms):
        return np.array([[self.langs.get(s.split('/')[0], 0) if '/' in s else 0 for s in syms]], dtype=np.int64)
    def spk(self, key, n):
        return np.tile(self.emb[key][None, None, :], (1, n, 1)).astype(np.float32)

# ---------------------------------------------------------------- phrase building
def build_phrase(syls, lang, gap_after, head=0.45, tail=0.35):
    """syls: [{text, notes:[[t0,dur,midi]]}] of one line. Returns phrase dict with
    phoneme symbols, vowel flags, word grouping, note list (all times in seconds)."""
    t_start = syls[0]['notes'][0][0] - head
    end_notes = syls[-1]['notes'][-1][0] + syls[-1]['notes'][-1][1]
    rest_at = end_notes - gap_after
    t_end = rest_at + tail
    pfx = lang + '/'
    syms, vowel, owner = ['SP'], [True], [-1]     # owner = syllable index whose note the phoneme belongs to
    prev = 'SP'
    if lang == 'en':
        lex, problems = lexicon_for(syls)
        if problems: raise SystemExit('no English pronunciation for: ' + '; '.join(problems) + ' (add it to OVERRIDES in tools/songs/en_lexicon.py)')
    for k, s in enumerate(syls):
        if lang == 'en':
            ph = list(lex[k])
            vow = [p in EN_VOWELS for p in ph]
        else:
            ph = es_syllable(s['text'], prev)
            vow = [p in ES_VOWELS for p in ph]
        if sum(vow) != 1: raise SystemExit(f'syllable "{s["text"]}" -> {ph}: needs exactly one vowel')
        if vow[0] and prev == 'SP':          # vowel right after silence: clean glottal onset
            ph = ['vf'] + ph; vow = [False] + vow
        for p, v in zip(ph, vow):
            syms.append(p if p in ('vf', 'hh', 'cl') else pfx + p); vowel.append(v); owner.append(k)
        prev = ph[-1]
    # a word ending in the consonant the next word starts with is sung once ("one new" -> "wah-new")
    k = 1
    while k < len(syms) - 1:
        if syms[k] == syms[k + 1] and not vowel[k] and owner[k] != owner[k + 1]:
            del syms[k]; del vowel[k]; del owner[k]
        k += 1
    syms.append('SP'); vowel.append(True); owner.append(len(syls))
    # word = a vowel (or SP) + the consonants after it, up to the next vowel
    starts = [i for i, v in enumerate(vowel) if v]
    word_div = [b - a for a, b in zip(starts, starts[1:] + [len(syms)])]
    onsets = [t_start] + [s['notes'][0][0] for s in syls] + [rest_at]
    bounds = onsets + [t_end]
    word_dur_s = [bounds[i + 1] - bounds[i] for i in range(len(onsets))]
    notes = [(t_start, syls[0]['notes'][0][0] - t_start, syls[0]['notes'][0][2])]
    for k, s in enumerate(syls):
        for j, (t0, d, m) in enumerate(s['notes']):
            if k == len(syls) - 1 and j == len(s['notes']) - 1: d = rest_at - t0
            notes.append((t0, d, m))
    notes.append((rest_at, t_end - rest_at, syls[-1]['notes'][-1][2]))
    midi_of = lambda o: syls[min(max(o, 0), len(syls) - 1)]['notes'][0][2]
    return dict(syms=syms, vowel=vowel, owner=owner, word_div=word_div, word_dur_s=word_dur_s,
                notes=notes, t_start=t_start, t_end=t_end, ph_midi=[midi_of(o) for o in owner])

def frames_of(times):
    """seconds (cumulative) -> integer frame boundaries"""
    return np.round(np.asarray(times) * FPS).astype(np.int64)

def render_phrase(bank, P, opt, rng):
    syms = P['syms']; n = len(syms)
    tok_v = bank.ids(syms, bank.ph_var); lang = bank.lang_ids(syms)
    # word durations in frames (from rounded cumulative boundaries)
    wb = frames_of(np.concatenate([[0], np.cumsum(P['word_dur_s'])]))
    word_dur = np.diff(wb)
    # --- durations
    enc, mask = bank.ling_dur.run(None, {'tokens': tok_v, 'languages': lang,
        'word_div': np.array([P['word_div']], np.int64), 'word_dur': word_dur[None].astype(np.int64)})
    pred = bank.dur.run(None, {'encoder_out': enc, 'x_masks': mask,
        'ph_midi': np.array([P['ph_midi']], np.int64), 'spk_embed': bank.spk('dur', n)})[0][0]
    pred = np.maximum(pred, 1.0)
    ph_dur_f = np.zeros(n)
    i = 0
    for w, wd in zip(P['word_div'], word_dur):
        seg = pred[i:i + w].astype(np.float64)
        if w > 1 and opt.cons != 1.0:               # longer consonants = crisper words
            seg[1:] *= opt.cons
            if seg[1:].sum() > 0.6 * seg.sum(): seg[1:] *= 0.6 * seg.sum() / seg[1:].sum()
        # as in DiffSinger's own inference: scale the word's predicted phoneme
        # lengths so the word exactly fills its slot (vowel lands on the beat)
        ph_dur_f[i:i + w] = seg * wd / seg.sum()
        i += w
    cb = np.round(np.concatenate([[0], np.cumsum(ph_dur_f)])).astype(np.int64)
    ph_dur = np.maximum(np.diff(cb), 1)
    # keep the total exactly equal to the word grid
    ph_dur[-1] += int(wb[-1] - ph_dur.sum())
    T = int(ph_dur.sum())
    phd = ph_dur[None].astype(np.int64)
    # --- notes
    nb = frames_of(np.array([nt[0] for nt in P['notes']] + [P['t_end']]) - P['t_start'])
    note_dur = np.diff(nb); note_dur[-1] += T - note_dur.sum()
    note_midi = np.array([nt[2] for nt in P['notes']], np.float32) + 12 * opt.octave
    base = np.repeat(note_midi, note_dur).astype(np.float32)
    # --- pitch
    enc, _ = bank.ling_pitch.run(None, {'tokens': tok_v, 'languages': lang, 'ph_dur': phd})
    pitch = bank.pitch.run(None, {'encoder_out': enc, 'ph_dur': phd, 'note_midi': note_midi[None],
        'note_dur': note_dur[None].astype(np.int64), 'pitch': base[None], 'expr': np.full((1, T), opt.expr, np.float32),
        'retake': np.ones((1, T), bool), 'spk_embed': bank.spk('pitch', T), 'steps': np.array(opt.steps_pitch, np.int64)})[0]
    # --- gentle intonation fix: the pitch model sometimes sings fast eighth notes
    # flat (undershoot at a melodic peak). Shift each sung note by a fraction of its
    # median error (middle 60% of the note), with smooth ramps, so scoops and
    # vibrato stay but the note centre lands on pitch.
    if opt.tune > 0:
        corr = np.zeros(T)
        for k in range(1, len(note_dur) - 1):
            a, b = int(nb[k]), int(nb[k + 1]); n_ = b - a
            mid = pitch[0, a + int(0.2 * n_): b - int(0.2 * n_)]
            if len(mid) < 2: continue
            err = float(np.median(mid) - note_midi[k])
            if abs(err) > 0.12: corr[a:b] = -opt.tune * err
        ker = np.hanning(9); ker /= ker.sum()            # ~50 ms smoothing
        corr = np.convolve(np.pad(corr, 4, mode='edge'), ker, 'valid')
        pitch = (pitch + corr[None, :T]).astype(np.float32)
    # --- variance (breathiness, tension)
    enc, _ = bank.ling_var.run(None, {'tokens': tok_v, 'languages': lang, 'ph_dur': phd})
    br, te = bank.var.run(None, {'encoder_out': enc, 'ph_dur': phd, 'pitch': pitch,
        'breathiness': np.zeros((1, T), np.float32), 'tension': np.zeros((1, T), np.float32),
        'retake': np.ones((1, T, 2), bool), 'spk_embed': bank.spk('var', T), 'steps': np.array(opt.steps_var, np.int64)})
    # --- acoustic + vocoder
    f0 = (440.0 * 2 ** ((pitch - 69) / 12)).astype(np.float32)
    mel = bank.acoustic.run(None, {'tokens': bank.ids(syms, bank.ph), 'languages': lang, 'durations': phd,
        'f0': f0, 'tension': te, 'breathiness': br, 'gender': np.full((1, T), opt.gender, np.float32),
        'velocity': np.full((1, T), opt.velocity, np.float32), 'spk_embed': bank.spk('ac', T),
        'depth': np.array(opt.depth, np.float32), 'steps': np.array(opt.steps_ac, np.int64)})[0]
    wav = bank.vocoder.run(None, {'mel': mel, 'f0': f0})[0][0]
    return wav.astype(np.float64), dict(ph_dur=ph_dur, pitch=pitch[0], notes=note_midi, note_dur=note_dur)

def write_wav(path, y):
    y = np.clip(y, -1, 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((y * 32767).astype('<i2').tobytes())

def main():
    for stream in (sys.stdout, sys.stderr):
        try: stream.reconfigure(encoding='utf-8')
        except Exception: pass
    ap = argparse.ArgumentParser()
    ap.add_argument('bank'); ap.add_argument('timeline'); ap.add_argument('lang'); ap.add_argument('speed'); ap.add_argument('out')
    ap.add_argument('--gender', type=float, default=0.0)
    ap.add_argument('--expr', type=float, default=1.0)
    ap.add_argument('--octave', type=int, default=0)
    ap.add_argument('--depth', type=float, default=0.3)
    ap.add_argument('--steps-ac', type=int, default=20)
    ap.add_argument('--steps-var', type=int, default=40)
    ap.add_argument('--steps-pitch', type=int, default=10)
    ap.add_argument('--tune', type=float, default=0.7, help='0..1 how much to pull off-pitch note centres onto the note')
    ap.add_argument('--cons', type=float, default=1.0, help='consonant length factor (>1 = crisper)')
    ap.add_argument('--velocity', type=float, default=1.0, help='DiffSinger speed embed (OpenUtau VELC 2^(x/100))')
    ap.add_argument('--level-db', type=float, default=-20.6, help='average level of the sung parts, dBFS')
    ap.add_argument('--lines', default='')
    ap.add_argument('--debug', default='')
    ap.add_argument('--es-allophones', action='store_true', help='use fricative B/D/G between vowels (Spanish)')
    ap.add_argument('--check', action='store_true', help='only check every line can be pronounced (no models, no audio)')
    opt = ap.parse_args()
    global ES_PLAIN_BDG
    ES_PLAIN_BDG = not opt.es_allophones
    tl = json.load(open(opt.timeline, encoding='utf8'))['langs'][opt.lang][opt.speed]
    if opt.check:
        bad = 0
        for li, L in enumerate(tl['lines']):
            try: build_phrase(tl['syl'][L['syl'][0]:L['syl'][1]], opt.lang, 0.0)
            except SystemExit as e:
                bad += 1
                print(f'  {opt.lang} line {li + 1} {L["text"]!r}: {e}', flush=True)
        sys.exit(1 if bad else 0)
    t0 = time.time()
    bank = Bank(opt.bank)
    print(f'loaded models in {time.time() - t0:.1f}s', flush=True)
    lines = tl['lines']
    sel = range(len(lines))
    if opt.lines:
        sel = [int(x) for x in opt.lines.split(',')] if ',' in opt.lines else range(int(opt.lines.split('-')[0]), int(opt.lines.split('-')[1]) + 1)
    total = np.zeros(int((tl['total'] + 2) * SR))
    dbg = []
    rng = np.random.default_rng(0)
    t1 = time.time()
    for li in sel:
        L = lines[li]
        syls = tl['syl'][L['syl'][0]:L['syl'][1]]
        last = syls[-1]['notes'][-1]
        nxt = lines[li + 1]['t0'] if li + 1 < len(lines) else None
        follows = nxt is not None and abs(nxt - L['t1']) < 1e-3
        gap = min(0.16, 0.3 * last[1]) if follows else 0.0
        P = build_phrase(syls, opt.lang, gap)
        y, info = render_phrase(bank, P, opt, rng)
        s = int(round(P['t_start'] * SR))
        y = y[:max(0, len(total) - s)]
        fi = int(0.02 * SR); y[:fi] *= np.linspace(0, 1, fi)
        total[s:s + len(y)] += y
        dbg.append(dict(line=li, text=L['text'], t_start=P['t_start'], syms=P['syms'], ph_dur=info['ph_dur'].tolist(),
                        pitch=np.round(info['pitch'], 2).tolist(), notes=info['notes'].tolist(), note_dur=info['note_dur'].tolist()))
        print(f'  line {li:2d} {L["text"]!r}: {len(y) / SR:.1f}s audio, {time.time() - t1:.1f}s elapsed', flush=True)
    # level: the sung parts (frames above -45 dBFS) average opt.level_db, the same
    # loudness the Kokoro voice had, so the mix against the band stays as before
    fr = 2048
    blocks = total[:len(total) // fr * fr].reshape(-1, fr)
    rms = np.sqrt((blocks ** 2).mean(axis=1))
    act = rms[rms > 10 ** (-45 / 20)]
    if len(act):
        g = 10 ** (opt.level_db / 20) / np.sqrt((act ** 2).mean())
        peak = np.abs(total).max() * g
        if peak > 0.89: g *= 0.89 / peak          # keep 1 dB of headroom
        total = total * g
    write_wav(opt.out, total)
    if opt.debug: json.dump(dbg, open(opt.debug, 'w', encoding='utf8'))
    print(f'wrote {opt.out}; render {time.time() - t1:.1f}s (+ {t1 - t0:.1f}s model load)')

if __name__ == '__main__':
    main()
