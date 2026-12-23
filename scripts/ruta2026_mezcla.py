"""Ruta TUR4all 2026 · mezcla de voz y música («The Trip», MarkJuly, Pixabay).
- Edición de la música en la rejilla de compases: la banda entra al empezar el viaje (5,8 s) y,
  en el tramo sin voz de octubre, salta SALTO_COMPASES compases con fundido corto para que el final
  de la canción caiga en el cierre.
- La música baja DUCK_DB cuando habla la voz (tramos sacados de src/ruta2026/locucion.ts).
- Mezcla final normalizada a -14 LUFS / -1 dBTP.
Uso: python3 -I scripts/ruta2026_mezcla.py <musica.mp3> <voz.wav> <salida.wav> <total_s> [--sincro=…] [--corte=s] [--compases=n]
  --corte: segundo del vídeo donde se edita la música; --compases: compases que salta (negativo = repite).
"""
import re, subprocess, sys, json
import numpy as np
import librosa

MUSICA, VOZ, SALIDA, TOTAL = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
OPC = dict(a[2:].split('=', 1) for a in sys.argv[5:] if a.startswith('--'))
SR = 48000
INICIO_VIAJE = 5.8          # JOURNEY_START
CORTE_VIDEO = float(OPC.get('corte', 62.9))         # segundo del vídeo donde se hace el salto (pausa sin voz entre septiembre y octubre)
SALTO_COMPASES = int(OPC.get('compases', 4))         # con el cierre de 12 s, el final de la canción cae al empezar el aterrizaje (~106,3 s)
MUSICA_DB = -3.0            # ganancia de la música sin voz (antes de normalizar el total)
DUCK_DB = -21.0             # bajo la voz, la música queda ~20 dB por debajo (WCAG 1.4.7, audio de fondo)
XF = 0.12                   # fundido del salto (s)

def leer(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()

# Rejilla de pulsos y compases de la canción
y, sr = librosa.load(MUSICA, sr=22050, mono=True)
_, frames = librosa.beat.beat_track(y=y, sr=sr)
beats = librosa.frames_to_time(frames, sr=sr)
i_drop = int(np.argmin(abs(beats - 17.5)))            # entrada de la banda completa
offset = beats[i_drop] - INICIO_VIAJE                  # la canción empieza en este segundo
i_corte = i_drop + 4 * round((CORTE_VIDEO + offset - beats[i_drop]) / (4 * np.median(np.diff(beats))))
t_corte, t_destino = beats[i_corte], beats[i_corte + 4 * SALTO_COMPASES]

m = leer(MUSICA)
s = lambda t: int(round(t * SR))
a = m[s(offset):s(t_corte) + s(XF)]
b = m[s(t_destino):]
n = s(XF)
ramp = np.linspace(0, 1, n, dtype=np.float32)[:, None]
musica = np.concatenate([a[:-n], a[-n:] * (1 - ramp) + b[:n] * ramp, b[n:]])
L = s(TOTAL)
musica = np.pad(musica, ((0, max(0, L - len(musica))), (0, 0)))[:L]
fin = s(1.2)
musica[-fin:] *= np.linspace(1, 0, fin, dtype=np.float32)[:, None]   # cola suave al final del vídeo

# Envolvente de ducking a partir de los tramos de voz
ts = open(OPC.get('sincro', 'src/ruta2026/locucion.ts'), encoding='utf-8').read()
tramos = [(float(st), float(b2) - float(a2)) for st, a2, b2 in re.findall(r"\{start: ([0-9.]+), src: \[([0-9.]+), ([0-9.]+)\]", ts)]
g = np.ones(L, np.float32)
duck = 10 ** (DUCK_DB / 20)
t = np.arange(L) / SR
for st, d in tramos:
    ini, fin_v = st - 0.25, st + d + 0.15
    bajada = np.clip((t - ini) / 0.25, 0, 1)            # baja en 0,25 s antes de hablar
    subida = np.clip((fin_v + 0.5 - t) / 0.5, 0, 1)     # sube en 0,5 s al terminar
    env = np.minimum(bajada, subida)
    g = np.minimum(g, 1 - (1 - duck) * env)
musica *= (10 ** (MUSICA_DB / 20)) * g[:, None]

voz = leer(VOZ)[:L]
voz = np.pad(voz, ((0, L - len(voz)), (0, 0)))
mezcla = (musica + voz).astype(np.float32)
tmp = SALIDA + '.tmp.wav'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', tmp], input=mezcla.tobytes(), check=True)
# Normalización en dos pasadas a -14 LUFS / -1 dBTP
m1 = subprocess.run(['ffmpeg', '-hide_banner', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1:LRA=9:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(m1[m1.rindex('{'):m1.rindex('}') + 1])
f = f"loudnorm=I=-14:TP=-1:LRA=9:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-af', f + ',aresample=48000', '-c:a', 'pcm_s16le', SALIDA], check=True)
subprocess.run(['rm', '-f', tmp])
print(f'offset {offset:.2f} s · corte en canción {t_corte:.2f} → {t_destino:.2f} s (vídeo {t_corte - offset:.2f} s) · final de la canción en vídeo {134.03 - offset - (t_destino - t_corte):.1f} s')
