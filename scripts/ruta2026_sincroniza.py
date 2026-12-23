"""Ruta TUR4all 2026 · sincroniza una toma completa de ElevenLabs con el vídeo.
1. Detecta los tramos de voz de la toma y los reparte entre las frases del guion (programación dinámica:
   la duración de cada frase debe ser proporcional a su texto).
2. Coloca cada frase en el vídeo y calcula cuándo entra cada momento (tarjeta + mapa) para que la tarjeta
   aparezca justo antes de que la voz la nombre. Si dos tarjetas quedarían demasiado juntas, la voz espera.
3. Escribe src/ruta2026/sincro_<versión>.ts (frases, subtítulos y entradas de los momentos).
Uso: python3 -I scripts/ruta2026_sincroniza.py <meses|territorio> <toma.mp3>
"""
import json, re, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ruta2026_guiones import GUIONES  # noqa: E402

VARIANTE, TOMA = sys.argv[1], sys.argv[2]
U = GUIONES[VARIANTE]
RAIZ = Path(__file__).resolve().parent.parent

# Escenas fijas (deben coincidir con SCENES en data.ts)
INTRO, LEYENDA, CIERRE, OUTRO = 3.0, 2.8, 12.0, 7.0
JOURNEY_START = INTRO + LEYENDA
GAP = 0.35            # pausa mínima entre frases
SPAN_MISMA = 1.45     # tiempo mínimo de un momento si el mapa no cambia de región
SPAN_CAMBIO = 2.1     # … si cambia de región (incluye el viaje del mapa)
LEAD_MISMA, LEAD_CAMBIO = 0.45, 1.0   # la tarjeta entra este tiempo antes de que la voz la nombre

# --- 1. Tramos de voz ---------------------------------------------------------
dur_toma = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', TOMA], capture_output=True, text=True).stdout)
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', TOMA, '-af', 'silencedetect=n=-40dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
starts = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', log)]
ends = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', log)]
sil = list(zip(starts, ends + [dur_toma] * (len(starts) - len(ends))))
seg, t = [], 0.0
for a, b in sil:
    if a - t > 0.08:
        seg.append((t, a))
    t = b
if dur_toma - t > 0.08:
    seg.append((t, dur_toma))

def peso(txt):
    return len(txt) + 14 * txt.count('...') + 4 * len(re.findall(r'[.:!?]', txt))

W = [peso(u['voz']) for u in U]
rate = (sum(b - a for a, b in seg)) / sum(W)
n, m = len(seg), len(U)
INF = float('inf')
for _ in range(3):
    # dp[k][j]: mejor coste asignando las k primeras frases a los j primeros tramos
    dp = [[INF] * (n + 1) for _ in range(m + 1)]
    bk = [[0] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = 0
    for k in range(1, m + 1):
        e = rate * W[k - 1]
        for j in range(k, n - (m - k) + 1):
            best, arg = INF, 0
            for i in range(k - 1, j):
                if dp[k - 1][i] == INF:
                    continue
                d = seg[j - 1][1] - seg[i][0]
                c = dp[k - 1][i] + (d - e) ** 2 / max(e, 1.0)
                if c < best:
                    best, arg = c, i
            dp[k][j], bk[k][j] = best, arg
    cortes, j = [], n
    for k in range(m, 0, -1):
        i = bk[k][j]
        cortes.append((i, j))
        j = i
    cortes.reverse()
    tramos = [(seg[i][0], seg[j - 1][1]) for i, j in cortes]
    rate = sum(b - a for a, b in tramos) / sum(W)

# --- 2. Colocación en el vídeo ------------------------------------------------
beats_ts = (RAIZ / 'src/ruta2026/data.ts').read_text()
nombre = 'BEATS_TERRITORIO' if VARIANTE == 'territorio' else 'BEATS_MESES'
blk = beats_ts[beats_ts.index(f'export const {nombre}'):]
blk = blk[:blk.index('\n];')]
regiones = re.findall(r"region: '(\w+)'", blk)
NB = len(regiones)

def cambia(i):
    return i == 0 or regiones[i] != regiones[i - 1]

span = lambda i: SPAN_CAMBIO if (i + 1 < NB and cambia(i + 1)) else SPAN_MISMA

# Tramos de cada frase y paso de «fracción del texto» a segundo de la toma (solo cuenta el tiempo hablado)
segs_u = [list(range(i, j)) for i, j in cortes]
def t_toma(k, frac):
    ss = [seg[x] for x in segs_u[k]]
    total = sum(b - a for a, b in ss)
    obj = frac * total
    for a, b in ss:
        if obj <= b - a:
            return a + obj
        obj -= b - a
    return ss[-1][1]

def seg_de(k, tt):
    for x in segs_u[k]:
        if seg[x][0] - 1e-6 <= tt <= seg[x][1] + 1e-6:
            return x
    return min(segs_u[k], key=lambda x: abs(seg[x][0] - tt))

# off[x]: desfase (vídeo − toma) del tramo x. Solo puede crecer: la voz espera, nunca se solapa.
off = [None] * n
beat_start = [None] * NB
libre = JOURNEY_START
tarde, esperas = [], []
cur = None
ult_x = -1
for k, u in enumerate(U):
    tipo = u.get('tipo', 'viaje')
    a_k = seg[segs_u[k][0]][0]
    if tipo == 'intro':
        cur = 0.6 - a_k
    elif tipo == 'gracias':
        fin_voz = seg[segs_u[k - 1][-1]][1] + off[segs_u[k - 1][-1]]
        cierre = max(libre, fin_voz + 0.6)
        cur = cierre + 0.5 - a_k
    elif tipo == 'cifras':
        cur = cierre + CIERRE + 0.2 - a_k
    for x in segs_u[k]:
        off[x] = cur
    if tipo != 'viaje':
        continue
    voz = u['voz']
    for bi, pal in u['beats']:
        frac = voz.index(pal) / len(voz) if pal else 0.0
        mt = t_toma(k, frac)
        lead = LEAD_CAMBIO if cambia(bi) else LEAD_MISMA
        x = seg_de(k, mt)
        s_ = mt + off[x] - lead
        if s_ < libre and x == ult_x:
            # mismo tramo de voz que la tarjeta anterior: no hay pausa donde esperar; la tarjeta llega algo tarde
            tarde.append((bi, round(libre - s_, 2)))
            s_ = libre
        elif s_ < libre:
            # la voz espera desde el principio de su tramo hasta que la tarjeta pueda entrar
            extra = libre - s_
            for y in range(x, n):
                if off[y] is not None:
                    off[y] += extra
            cur += extra
            esperas.append((bi, round(extra, 2)))
            s_ = libre
        beat_start[bi] = s_
        libre = s_ + span(bi)
        ult_x = x

assert all(s is not None for s in beat_start), beat_start
journey_end = cierre
total = journey_end + CIERRE + OUTRO

# Piezas de voz: tramos consecutivos con el mismo desfase
piezas = []
for x in range(n):
    if piezas and abs(off[x] - piezas[-1]['off']) < 1e-6 and x == piezas[-1]['ult'] + 1:
        piezas[-1]['b'] = seg[x][1]; piezas[-1]['ult'] = x
    else:
        piezas.append(dict(a=seg[x][0], b=seg[x][1], off=off[x], ult=x))
v = lambda x, tt: tt + off[x]

# Subtítulos: cada bloque empieza en proporción a sus caracteres dentro del tiempo hablado de la frase
subs = []
for k, u in enumerate(U):
    if not u['sub']:
        continue
    blocks = u['sub']
    tot = sum(len(b) for b in blocks)
    acc, ini = 0, []
    for i, b in enumerate(blocks):
        frac = u['desde'] if (i == 0 and u.get('desde')) else acc / tot
        tt = t_toma(k, frac)
        ini.append(v(seg_de(k, tt), tt))
        acc += len(b)
    ult = segs_u[k][-1]
    fin_frase = v(ult, seg[ult][1])
    sig = v(segs_u[k + 1][0], seg[segs_u[k + 1][0]][0]) if k + 1 < m else total
    for i, b in enumerate(blocks):
        st = ini[i] - 0.05
        en = ini[i + 1] - 0.05 if i + 1 < len(blocks) else min(fin_frase + 0.45, sig - 0.1)
        subs.append(dict(t=b, start=round(st, 2), end=round(en, 2)))

# --- 3. Salida ------------------------------------------------------------------
def js(x):
    return json.dumps(x, ensure_ascii=False)

out = [f'// Generado por scripts/ruta2026_sincroniza.py ({VARIANTE}, {Path(TOMA).name}). No editar a mano:',
       '// cambiar scripts/ruta2026_guiones.py y volver a ejecutar el script.', '',
       f'export const TOMA = {js(Path(TOMA).name)};',
       f'export const BEAT_STARTS: number[] = {js([round(s, 3) for s in beat_start])};',
       f'export const JOURNEY_END_S = {round(journey_end, 3)};',
       f'export const TOTAL_S = {round(total, 3)};', '',
       '// Piezas de la toma colocadas en el vídeo (start = segundo del vídeo, src = tramo de la toma)',
       'export const PIEZAS = [']
for p_ in piezas:
    out.append(f"  {{start: {round(p_['a'] + p_['off'], 3)}, src: [{round(p_['a'], 3)}, {round(p_['b'], 3)}]}},")
out += ['];', '', 'export const SUBTITULOS = [']
for s_ in subs:
    out.append(f"  {{texto: {js(s_['t'])}, start: {s_['start']}, end: {s_['end']}}},")
out.append('];')
(RAIZ / f'src/ruta2026/sincro_{VARIANTE}.ts').write_text('\n'.join(out) + '\n')

for k, u in enumerate(U):
    x0, x1 = segs_u[k][0], segs_u[k][-1]
    print(f"{v(x0, seg[x0][0]):7.2f}–{v(x1, seg[x1][1]):7.2f}  [{seg[x0][0]:6.2f}–{seg[x1][1]:6.2f}]  {u['voz'][:64]}")
print(f'tramos de voz: {n} · frases: {m} · piezas: {len(piezas)} · fin del viaje {journey_end:.2f} s · total {total:.2f} s')
print('esperas de la voz (momento, s):', esperas)
print('tarjetas que llegan tarde (momento, s):', tarde)
largas = [ln for u in U if u['sub'] for t in u['sub'] for ln in t.split('\n') if len(ln) > 30]
print('líneas de subtítulo > 30 caracteres:', largas)
cps = [(s_['t'].replace(chr(10), ' ')[:30], round(len(s_['t']) / max(0.1, s_['end'] - s_['start']), 1)) for s_ in subs]
print('subtítulos > 17 c/s:', [c for c in cps if c[1] > 17])
