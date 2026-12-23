"""Calcula el ancho (en em) de cada nombre de COMPANEROS con la Nunito 800 real.
Uso: python3 -I scripts/ruta2026_anchos.py  -> escribe src/ruta2026/anchos.ts
Volver a ejecutarlo cada vez que cambie la lista de agradecimientos."""
import json, re, sys
from pathlib import Path
from fontTools.ttLib import TTFont

raiz = Path(__file__).resolve().parent.parent
fuentes = [TTFont(raiz / f'node_modules/@fontsource/nunito/files/nunito-{s}-800-normal.woff2') for s in ('latin', 'latin-ext')]
src = (raiz / 'src/ruta2026/data.ts').read_text()
blk = src[src.index('export const COMPANEROS'):]
blk = blk[:blk.index('];')]
nombres = re.findall(r'"([^"]+)"', blk)

def ancho(c):
    for f in fuentes:
        cm = f.getBestCmap()
        if ord(c) in cm:
            return f['hmtx'][cm[ord(c)]][0] / f['head'].unitsPerEm
    return 0.6

anchos = {n: round(sum(ancho(c) for c in n), 4) for n in nombres}
(raiz / 'src/ruta2026/anchos.ts').write_text(
    '// Generado por scripts/ruta2026_anchos.py: ancho de cada nombre en em (Nunito 800). No editar a mano.\n'
    'export const ANCHOS_EM: Record<string, number> = ' + json.dumps(anchos, ensure_ascii=False, indent=1) + ';\n')
print(len(anchos), 'nombres')
