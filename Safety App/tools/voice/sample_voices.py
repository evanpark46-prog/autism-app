"""Record one EN and one ES sample line with several Kokoro voices so a
grown-up can pick the app's narrator. Writes tools/dev/out/voices/*.mp3 and
an index.html to listen side by side.
    PYTHONPATH=~/.cache/kokoro/pkgs python tools/voice/sample_voices.py --model-dir ~/.cache/kokoro/model
"""
import argparse, os, sys
import numpy as np, lameenc
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'tools', 'dev', 'out', 'voices')
EN = "Hi, I'm Captain Caution. Feeling like it's too much? Tap this button any time to take a calm break. You're doing great."
ES = "Hola, soy el Capitán Cautela. ¿Sientes que es demasiado? Toca este botón cuando quieras para tomar un descanso tranquilo. Lo estás haciendo muy bien."
# (file id, label, lang, voice or blend, speed)
CANDIDATES = [
    ('en-heart', 'Heart (current app voice), American', 'en-us', 'af_heart', 0.92),
    ('en-heart-calm', 'Heart, slower and calmer', 'en-us', 'af_heart', 0.84),
    ('en-bella', 'Bella, American, warm', 'en-us', 'af_bella', 0.88),
    ('en-nicole', 'Nicole, American, soft and quiet', 'en-us', 'af_nicole', 0.9),
    ('en-sarah', 'Sarah, American, gentle', 'en-us', 'af_sarah', 0.88),
    ('en-aoede', 'Aoede, American', 'en-us', 'af_aoede', 0.88),
    ('en-kore', 'Kore, American', 'en-us', 'af_kore', 0.88),
    ('en-emma', 'Emma, British, calm', 'en-gb', 'bf_emma', 0.88),
    ('en-isabella', 'Isabella, British', 'en-gb', 'bf_isabella', 0.88),
    ('en-heart-bella', 'Mix: Heart + Bella', 'en-us', ('af_heart', 'af_bella'), 0.86),
    ('en-heart-nicole', 'Mix: Heart + Nicole (softest)', 'en-us', ('af_heart', 'af_nicole'), 0.86),
    ('es-dora', 'Dora (current app voice)', 'es', 'ef_dora', 0.95),
    ('es-dora-calm', 'Dora, slower and calmer', 'es', 'ef_dora', 0.86),
    ('es-dora-heart', 'Mix: Dora + Heart (warmer)', 'es', ('ef_dora', 'af_heart'), 0.88),
]
def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--model-dir', required=True); ap.add_argument('--bitrate', type=int, default=64)
    a = ap.parse_args()
    from kokoro_onnx import Kokoro
    k = Kokoro(os.path.join(a.model_dir, 'kokoro-v1.0.onnx'), os.path.join(a.model_dir, 'voices-v1.0.bin'))
    have = set(k.get_voices())
    os.makedirs(OUT, exist_ok=True)
    rows = []
    for fid, label, code, voice, speed in CANDIDATES:
        if isinstance(voice, tuple):
            if not all(v in have for v in voice): print('skip', fid); continue
            style = np.add(k.get_voice_style(voice[0]) * 0.5, k.get_voice_style(voice[1]) * 0.5)
        else:
            if voice not in have: print('skip', fid); continue
            style = voice
        text = ES if code == 'es' else EN
        samples, sr = k.create(text, voice=style, speed=speed, lang=code)
        enc = lameenc.Encoder(); enc.set_bit_rate(a.bitrate); enc.set_in_sample_rate(sr); enc.set_channels(1); enc.set_quality(2)
        data = enc.encode((np.clip(samples, -1, 1) * 32767).astype(np.int16).tobytes()) + enc.flush()
        open(os.path.join(OUT, fid + '.mp3'), 'wb').write(data)
        rows.append((fid, label, code)); print('ok', fid, flush=True)
    items = ''.join(f'<li><span>{lab}</span><audio controls preload="none" src="{fid}.mp3"></audio><code>{fid}</code></li>' for fid, lab, code in rows)
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(
        '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Narrator voices</title>'
        '<style>body{font-family:system-ui,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;background:#fffaf0;color:#1d2a3a}'
        'li{list-style:none;display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:10px;margin:8px 0;background:#fff;border:2px solid #e3d9c6;border-radius:14px}'
        'span{flex:1 1 220px;font-weight:700}code{color:#7a6a55;font-size:.85rem}ul{padding:0}</style>'
        '<h1>Pick the narrator voice</h1><p>Same lines, different free voices (Kokoro, runs on this laptop). Tell Claude the name you like best.</p>'
        f'<ul>{items}</ul>')
    print('index written', len(rows))
if __name__ == '__main__': main()
