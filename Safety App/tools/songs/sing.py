"""Hero Jukebox singer: turns the app's narrator voice into a singing voice.

There's no free singing model that runs on a laptop CPU, so this does it the
old-fashioned way (like UTAU-style singing synths):
  1. Kokoro TTS (the same af_heart / ef_dora voices as the app's read-aloud)
     says each lyric WORD on its own.
  2. Multi-syllable words are cut into syllables at the loudness dips
     between vowels.
  3. Each syllable is re-timed and re-pitched onto its melody note(s) with
     TD-PSOLA: the voice's own pitch periods are cut out and laid down again
     at the note's pitch, so the voice keeps its own sound. The consonant
     before the vowel is placed just BEFORE the beat (as singers do), the
     vowel is stretched to fill the note, with a short glide between notes
     and gentle vibrato on long notes.

Input: a job JSON written by tools/songs/build-songs.js:
  { "lang": "en", "voice": "af_heart", "espeak": "en-us", "out": {"normal": "...wav", "slow": "...wav"},
    "words": [ { "say": "someone", "syls": [ { "normal": [[t0, dur, hz], ...], "slow": [...] }, ... ] }, ... ],
    "length": {"normal": seconds, "slow": seconds} }
Run with the system Python + Kokoro installed in ~/.cache/kokoro:
  PYTHONPATH=~/.cache/kokoro/pkgs python tools/songs/sing.py job.json
"""
import json, os, sys, wave
import numpy as np

SR = 24000
HOP = int(SR * 0.005)          # 5 ms analysis hop
WIN = int(SR * 0.030)
F0_MIN, F0_MAX = 70.0, 520.0
KOKORO_DIR = os.environ.get('KOKORO_DIR', os.path.expanduser('~/.cache/kokoro/model'))

_tts = None
def tts(text, voice, lang):
    global _tts
    if _tts is None:
        from kokoro_onnx import Kokoro
        _tts = Kokoro(os.path.join(KOKORO_DIR, 'kokoro-v1.0.onnx'), os.path.join(KOKORO_DIR, 'voices-v1.0.bin'))
    s, sr = _tts.create(text, voice=voice, speed=0.9, lang=lang)
    assert sr == SR
    return trim(np.asarray(s, dtype=np.float64))

def trim(x, thr=0.012):
    env = np.convolve(np.abs(x), np.ones(240) / 240, 'same')
    idx = np.where(env > thr)[0]
    if not len(idx): return x
    a, b = max(0, idx[0] - 240), min(len(x), idx[-1] + 480)
    return x[a:b]

# ---- analysis -----------------------------------------------------------------
def analyse(x):
    """Per-hop f0 (0 = unvoiced) and RMS."""
    n = max(1, (len(x) - WIN) // HOP + 1)
    f0 = np.zeros(n); rms = np.zeros(n)
    lo, hi = int(SR / F0_MAX), int(SR / F0_MIN)
    peak = np.max(np.abs(x)) + 1e-9
    for i in range(n):
        fr = x[i * HOP:i * HOP + WIN]
        if len(fr) < WIN: fr = np.pad(fr, (0, WIN - len(fr)))
        fr = fr - fr.mean()
        rms[i] = np.sqrt(np.mean(fr ** 2))
        if rms[i] < 0.04 * peak: continue
        ac = np.correlate(fr, fr, 'full')[WIN - 1:]
        if ac[0] <= 0: continue
        # normalised autocorrelation (accounts for the shrinking overlap)
        norm = ac[lo:hi] / (ac[0] * (WIN - np.arange(lo, hi)) / WIN)
        k = int(np.argmax(norm))
        if norm[k] > 0.55:
            lag = lo + k
            # parabolic refinement
            if 0 < k < len(norm) - 1:
                a, b, c = norm[k - 1], norm[k], norm[k + 1]
                d = 0.5 * (a - c) / (a - 2 * b + c + 1e-12)
                lag = lo + k + d
            f0[i] = SR / lag
    # remove isolated voiced/unvoiced blips
    v = f0 > 0
    for i in range(1, len(v) - 1):
        if v[i] != v[i - 1] and v[i] != v[i + 1]:
            f0[i] = 0 if v[i] else (f0[i - 1] + f0[i + 1]) / 2
    return f0, rms

def split_syllables(x, n, texts=None):
    """Cut a word into n pieces. Each cut goes at a loudness dip, preferring
    dips near where the syllable should end judging by its letters (so the
    dip inside a diphthong like "ue" or "ia" doesn't win)."""
    if n <= 1: return [(0, len(x))]
    f0, rms = analyse(x)
    w = np.convolve(rms * (0.4 + 0.6 * (f0 > 0)), np.ones(5) / 5, 'same')
    w = w / (w.max() + 1e-9)
    L = len(w)
    weights = [max(1, sum(ch.isalpha() for ch in t)) for t in texts] if texts and len(texts) == n else [1] * n
    minima = [i for i in range(2, L - 2) if w[i] <= w[i - 1] and w[i] <= w[i + 1]]
    cuts, last = [], 2
    for k in range(1, n):
        e = L * sum(weights[:k]) / sum(weights)
        best, score = None, 1e9
        for m in minima:
            if m <= last + 8 or m >= L - 8 * (n - k): continue   # keep every piece >= ~40 ms
            sc = w[m] + 3.0 * abs(m - e) / L
            if sc < score: best, score = m, sc
        if best is None: best = int(e)
        cuts.append(best); last = best
    edges = [0] + [c * HOP + WIN // 2 for c in cuts] + [len(x)]
    return [(edges[i], edges[i + 1]) for i in range(n)]

def pitch_marks(x, f0, v0, v1):
    """Pitch-synchronous marks (sample positions) across the voiced span."""
    def f_at(s):
        i = min(len(f0) - 1, max(0, (s - WIN // 2) // HOP))
        # nearest voiced value
        for d in range(0, 40):
            for j in (i - d, i + d):
                if 0 <= j < len(f0) and f0[j] > 0: return f0[j]
        return 180.0
    marks = []
    P = SR / f_at(v0)
    s = v0 + int(np.argmax(x[v0:v0 + int(P)])) if v0 + int(P) < len(x) else v0
    while s < v1:
        marks.append(s)
        P = SR / f_at(s)
        c = int(s + P); r = max(1, int(P * 0.2))
        a, b = max(0, c - r), min(len(x), c + r)
        if b <= a: break
        s = a + int(np.argmax(x[a:b]))
        if s <= marks[-1]: s = marks[-1] + int(P)
    return np.array(marks, dtype=np.int64)

# ---- synthesis --------------------------------------------------------------------
def sing_syllable(x, notes, prev_hz):
    """x: syllable audio. notes: [(t0, dur, hz)] relative times (t0 of first = 0).
    Returns (audio, lead_samples): audio starts lead_samples before the beat."""
    D = notes[-1][0] + notes[-1][1]
    f0, rms = analyse(x)
    vf = np.where(f0 > 0)[0]
    if len(vf) < 3:   # no vowel found: just place the sound, fitted to the note
        y = x[:int(D * SR)]
        return fade(y, 0.01, 0.03), 0
    v0 = int(vf[0] * HOP + WIN // 2 - HOP)
    v1 = int(vf[-1] * HOP + WIN // 2 + HOP)
    v0, v1 = max(0, v0), min(len(x), v1)
    onset, coda = x[:v0], x[v1:]
    L_on = min(len(onset), int(0.11 * SR))
    onset = onset[len(onset) - L_on:]
    L_co = min(len(coda), int(0.09 * SR), int(0.22 * D * SR))
    coda = fade(coda[:L_co], 0, 0.02) if L_co else coda[:0]
    marks = pitch_marks(x, f0, v0, v1)
    if len(marks) < 3:
        return fade(x[:int(D * SR)], 0.01, 0.03), 0
    Dv = max(int(0.06 * SR), int(D * SR) - L_co)
    out = np.zeros(Dv + 4 * int(SR / 60))

    # target pitch curve: glide into each note, vibrato on long notes
    def hz_at(t):
        cur = notes[0]
        for nt in notes:
            if t >= nt[0]: cur = nt
        i = notes.index(cur)
        from_hz = prev_hz if i == 0 else notes[i - 1][2]
        hz = cur[2]
        dt = t - cur[0]
        if from_hz and dt < 0.045 and abs(np.log2(from_hz / hz)) < 1.2:
            k = dt / 0.045; k = k * k * (3 - 2 * k)
            hz = from_hz * (hz / from_hz) ** k
        if cur[1] > 0.38 and dt > 0.2:
            depth = min(1.0, (dt - 0.2) / 0.25) * 0.28   # semitones
            hz *= 2 ** (depth * np.sin(2 * np.pi * 5.3 * dt) / 12)
        return hz

    # time map output -> source voiced span: keep the vowel's start natural,
    # stretch the middle, keep the last bit (into the coda) natural
    src_len = v1 - v0
    head = min(int(0.04 * SR), int(src_len * 0.3)); tail = min(int(0.03 * SR), int(src_len * 0.2))
    mid_src = max(1, src_len - head - tail); mid_out = max(1, Dv - head - tail)
    def src_of(to):
        if Dv <= src_len:  # compressing: plain linear
            return v0 + to * src_len / Dv
        if to < head: return v0 + to
        if to < head + mid_out: return v0 + head + (to - head) * mid_src / mid_out
        return v0 + head + mid_src + (to - head - mid_out)

    t = 0.0
    while t < Dv:
        hz = hz_at(t / SR)
        Pt = SR / hz
        s = src_of(t)
        k = int(np.clip(np.searchsorted(marks, s), 1, len(marks) - 1))
        if abs(marks[k - 1] - s) < abs(marks[k] - s): k -= 1
        m = marks[k]
        Ps = int(max(20, (marks[min(k + 1, len(marks) - 1)] - marks[max(k - 1, 0)]) / 2 if len(marks) > 2 else SR / 180))
        a, b = m - Ps, m + Ps
        if a >= 0 and b <= len(x):
            g = x[a:b] * np.hanning(b - a) * min(1.6, Pt / Ps)
            c = int(t)
            lo = c - Ps
            ga, gb = max(0, -lo), min(len(g), len(out) - lo)
            if gb > ga: out[lo + ga:lo + gb] += g[ga:gb]
        t += Pt
    out = out[:Dv]
    # even loudness across syllables
    r = np.sqrt(np.mean(out ** 2)) + 1e-9
    out *= np.clip(0.11 / r, 0.4, 3.0)
    out = fade(out, 0.006, 0.03 if L_co == 0 else 0.012)
    y = np.concatenate([fade(onset, 0.004, 0) * np.clip(0.11 / r, 0.4, 3.0), out, coda * np.clip(0.11 / r, 0.4, 3.0)])
    return y, L_on

def fade(y, a, b):
    y = y.copy()
    na, nb = min(len(y), int(a * SR)), min(len(y), int(b * SR))
    if na: y[:na] *= np.linspace(0, 1, na)
    if nb: y[len(y) - nb:] *= np.linspace(1, 0, nb)
    return y

def write_wav(path, y):
    y = np.clip(y, -1, 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((y * 32767).astype('<i2').tobytes())

def main(job_path):
    job = json.load(open(job_path, encoding='utf8'))
    cache = {}
    words = job['words']
    for wd in words:
        key = wd['say']
        if key not in cache:
            audio = tts(key, job['voice'], job['espeak'])
            cache[key] = (audio, split_syllables(audio, len(wd['syls']), [sy.get('text') for sy in wd['syls']]))
        elif len(cache[key][1]) != len(wd['syls']):
            cache[key] = (cache[key][0], split_syllables(cache[key][0], len(wd['syls']), [sy.get('text') for sy in wd['syls']]))
    for speed, path in job['out'].items():
        total = np.zeros(int((job['length'][speed] + 1) * SR))
        prev_hz, prev_end = None, -1
        for wd in words:
            audio, pieces = cache[wd['say']]
            if len(pieces) != len(wd['syls']): pieces = split_syllables(audio, len(wd['syls']), [sy.get('text') for sy in wd['syls']])
            for (a, b), syl in zip(pieces, wd['syls']):
                notes = syl[speed]
                t0 = notes[0][0]
                rel = [(n[0] - t0, n[1], n[2]) for n in notes]
                ph = prev_hz if (prev_end > 0 and t0 - prev_end < 0.25) else None
                y, lead = sing_syllable(audio[a:b], rel, ph)
                start = int(t0 * SR) - lead
                if start < 0: y, start = y[-start:], 0
                end = min(len(total), start + len(y))
                total[start:end] += y[:end - start]
                prev_hz, prev_end = notes[-1][2], notes[-1][0] + notes[-1][1]
        write_wav(path, total * 0.9)
        print(f"  sang {job['lang']} {speed}: {path}")

if __name__ == '__main__':
    main(sys.argv[1])
