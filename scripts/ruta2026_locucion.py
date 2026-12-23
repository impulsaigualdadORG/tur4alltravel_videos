"""Ruta TUR4all 2026 · monta la pista de locución a partir de la toma de ElevenLabs.
Lee en src/ruta2026/locucion.ts, para cada frase, su tramo en la toma (src) y su entrada en el vídeo (start).
Uso: python3 -I scripts/ruta2026_locucion.py <toma.mp3> <salida.wav> <duración_total_s> [--sincro=src/ruta2026/sincro_meses.ts] [N=frase.mp3 ...]
  --sincro: archivo con las piezas ({start, src}); por defecto src/ruta2026/locucion.ts.
  N=frase.mp3 sustituye la frase N (1 = primera) por un archivo que contiene solo esa frase (se recortan sus silencios).
"""
import re, subprocess, sys

toma, salida, total = sys.argv[1], sys.argv[2], float(sys.argv[3])
extra = sys.argv[4:]
sincro = next((a.split('=', 1)[1] for a in extra if a.startswith('--sincro=')), 'src/ruta2026/locucion.ts')
sustituye = {int(k) - 1: v for k, v in (a.split('=', 1) for a in extra if not a.startswith('--'))}
ts = open(sincro, encoding='utf-8').read()
frases = [(float(a), float(b), float(st)) for st, a, b in re.findall(r"\{start: ([0-9.]+), src: \[([0-9.]+), ([0-9.]+)\]", ts)]
assert len(frases) >= 1, len(frases)

parts, labels, entradas = [], [], ['-i', toma]
for k, (a, b, st) in enumerate(frases):
    if k in sustituye:
        # Frase regenerada aparte: se usa entera, sin los silencios del principio y del final
        entradas += ['-i', sustituye[k]]
        idx = len(entradas) // 2 - 1
        parts.append(f"[{idx}:a]silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.02,adelay={int(st*1000)}|{int(st*1000)}[f{k}]")
    else:
        a2, b2 = max(0, a - 0.04), b + 0.12  # pequeño margen para no cortar ataques ni colas
        d = b2 - a2
        parts.append(f"[0:a]atrim={a2:.3f}:{b2:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={d-0.06:.3f}:d=0.06,adelay={int(st*1000)}|{int(st*1000)}[f{k}]")
    labels.append(f"[f{k}]")
chain = ";".join(parts) + ";" + "".join(labels) + f"amix=inputs={len(labels)}:normalize=0,apad=whole_dur={total},atrim=0:{total}," \
    "highpass=f=80,deesser=i=0.35,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2," \
    "loudnorm=I=-16:TP=-1.5:LRA=7,aresample=48000[out]"
subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', *entradas, '-filter_complex', chain, '-map', '[out]', '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', salida], check=True)
print('ok', salida)
