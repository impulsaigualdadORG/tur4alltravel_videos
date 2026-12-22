"""Ruta TUR4all 2026 · monta la pista de locución a partir de la toma de ElevenLabs.
Lee en src/ruta2026/locucion.ts, para cada frase, su tramo en la toma (src) y su entrada en el vídeo (start).
Uso: python3 -I scripts/ruta2026_locucion.py <toma.mp3> <salida.wav> <duración_total_s>
"""
import re, subprocess, sys

toma, salida, total = sys.argv[1], sys.argv[2], float(sys.argv[3])
ts = open('src/ruta2026/locucion.ts', encoding='utf-8').read()
frases = [(float(a), float(b), float(st)) for st, a, b in re.findall(r"\{start: ([0-9.]+), src: \[([0-9.]+), ([0-9.]+)\]", ts)]
assert len(frases) == 14, len(frases)

parts, labels = [], []
for k, (a, b, st) in enumerate(frases):
    a2, b2 = max(0, a - 0.04), b + 0.12  # pequeño margen para no cortar ataques ni colas
    d = b2 - a2
    parts.append(f"[0:a]atrim={a2:.3f}:{b2:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={d-0.06:.3f}:d=0.06,adelay={int(st*1000)}|{int(st*1000)}[f{k}]")
    labels.append(f"[f{k}]")
chain = ";".join(parts) + ";" + "".join(labels) + f"amix=inputs={len(labels)}:normalize=0,apad=whole_dur={total},atrim=0:{total}," \
    "highpass=f=80,deesser=i=0.35,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2," \
    "loudnorm=I=-16:TP=-1.5:LRA=7,aresample=48000[out]"
subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', toma, '-filter_complex', chain, '-map', '[out]', '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', salida], check=True)
print('ok', salida)
