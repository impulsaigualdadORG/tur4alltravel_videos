import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {BAND_H, C, FONT, SAFE} from './theme';
import {CIFRAS, COMPANEROS, SCENES} from './data';
import {ANCHOS_EM} from './anchos';
import {sec} from './timeline';
import {KindIcon, Logo} from './components';

// ---------- Despegue: pantalla roja que se recoge en la cabecera ----------
export const FlapWord: React.FC<{word: string; start: number; tile: number}> = ({word, start, tile}) => {
  const f = useCurrentFrame();
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return (
    <div style={{display: 'flex', gap: 8, justifyContent: 'center'}}>
      {word.split('').map((ch, i) => {
        const settle = start + 6 + i * 3;
        // Cambio de letra cada 2 fotogramas como máximo: evita destellos
        const shown = f >= settle ? ch : chars[(Math.floor(f / 2) * 7 + i * 13) % chars.length];
        return (
          <div key={i} style={{width: tile, height: tile * 1.3, background: C.verdeOscuro, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.blanco, fontSize: tile * 0.9, fontWeight: 900, fontFamily: FONT, boxShadow: 'inset 0 -4px 0 rgba(0,0,0,0.3)', opacity: f < start ? 0 : 1}}>
            {shown}
          </div>
        );
      })}
    </div>
  );
};

// exit 'band': el rojo se recoge en la cabecera (v03); 'up': la pantalla entera sube y deja ver el diseño (v4 y v5)
export const Intro: React.FC<{exit?: 'band' | 'up'}> = ({exit = 'band'}) => {
  const f = useCurrentFrame();
  const end = sec(SCENES.intro);
  const h = exit === 'band' ? interpolate(f, [end - 14, end], [1920, BAND_H], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}) : 1920;
  const content = exit === 'band' ? interpolate(f, [end - 16, end - 8], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const up = exit === 'up' ? interpolate(f, [end - 14, end], [0, -1920], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)}) : 0;
  const sub = interpolate(f, [40, 52], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{transform: `translateY(${up}px)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: h, background: C.rojo}} />
      <div style={{opacity: content}}>
        <div style={{position: 'absolute', top: SAFE.top + 20, width: '100%', display: 'flex', justifyContent: 'center'}}>
          <Logo src="brand/tur4all/TUR4all_logo_blanco_horizontal.svg" height={150} />
        </div>
        <div style={{position: 'absolute', top: 640, width: '100%', display: 'flex', flexDirection: 'column', gap: 14}}>
          <FlapWord word="NUESTRO" start={2} tile={104} />
          <FlapWord word="VIAJE" start={6} tile={104} />
          <FlapWord word="2026" start={10} tile={150} />
        </div>
        <div style={{position: 'absolute', top: 1150, width: '100%', textAlign: 'center', color: C.blanco, fontFamily: FONT, fontSize: 46, fontWeight: 800, opacity: sub}}>
          Un año de turismo accesible
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cómo leer la ruta ----------
export const Leyenda: React.FC = () => {
  const f = useCurrentFrame();
  const dur = sec(SCENES.leyenda);
  const row = (i: number) => interpolate(f, [4 + i * 8, 14 + i * 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const out = interpolate(f, [dur - 8, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const items = [
    {kind: 'parada' as const, t: 'Parada', d: 'Destinos donde hemos trabajado'},
    {kind: 'escala' as const, t: 'Escala', d: 'Congresos, ferias y acciones de promoción'},
  ];
  return (
    <AbsoluteFill style={{opacity: out, fontFamily: FONT}}>
      {items.map((it, i) => (
        <div key={i} style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 620 + i * 210, background: C.blanco, border: `3px solid ${C.verdeOscuro}`, borderRadius: 24, padding: '26px 30px', display: 'flex', gap: 28, alignItems: 'center', opacity: row(i), transform: `translateY(${(1 - row(i)) * 30}px)`, boxShadow: '0 12px 26px rgba(0,0,0,0.14)'}}>
          <KindIcon kind={it.kind} size={84} />
          <div>
            <div style={{color: C.verdeOscuro, fontSize: 54, fontWeight: 900, lineHeight: 1}}>{it.t}</div>
            <div style={{color: C.verdeOscuro, fontSize: 32, fontWeight: 700, marginTop: 8}}>{it.d}</div>
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- Compañeros de viaje ----------

// Reparto de los agradecimientos en 3 pantallas, mezclados de forma estable (siempre igual en cada render)
const mezcla = <T,>(arr: T[], semilla: number) => {
  const a = [...arr];
  let x = semilla;
  for (let i = a.length - 1; i > 0; i--) {
    x = (x * 9301 + 49297) % 233280;
    const j = Math.floor((x / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const MEZCLADOS = mezcla(COMPANEROS, 2026);
const POR_PANTALLA = Math.ceil(MEZCLADOS.length / 3); // 3 pantallas de ~26 nombres: tumulto y aún legible
export const TUMULTO = [0, 1, 2].map((k) => MEZCLADOS.slice(k * POR_PANTALLA, (k + 1) * POR_PANTALLA)).map((pag, k) => {
  const llegada = mezcla(pag.map((_, i) => i), 7 + k);
  return pag.map((name, i) => ({name, orden: llegada.indexOf(i)}));
});

// Maquetación del «tumulto»: se calculan las filas con el ancho real de cada nombre (anchos.ts) y se elige,
// pantalla a pantalla, el mayor tamaño de letra que llena el espacio sin salirse de él.
// Zona A: todo el ancho seguro (x 65–1015, y 452–1164). Zona B: franja inferior que se detiene antes de la
// columna de botones de Instagram (x 65–845, y 1176–1262). Debajo queda la franja de subtítulos.
const ZONA_A = {top: 452, bottom: 1164, w: 950};
const ZONA_B = {top: 1176, bottom: 1262, w: 780};
export const GAP = 10, PAD_X = 14, PAD_Y = 21;
export const tamBase = (name: string): number => (name.length <= 12 ? 40 : name.length <= 24 ? 31 : 26);
type Item = {name: string; orden: number; i: number};
type Fila = {items: Item[]; y: number; h: number; w: number};
type Zona = {top: number; bottom: number; w: number};
export const maquetar = (pag: Item[], ZA: Zona = ZONA_A, ZB: Zona = ZONA_B, eMax = 1.3, base = tamBase) => {
  const anchoDe = (it: Item, e: number) => (ANCHOS_EM[it.name] ?? it.name.length * 0.6) * base(it.name) * e + 2 * PAD_X;
  const altoDe = (it: Item, e: number) => base(it.name) * e * 1.15 + PAD_Y;
  const empaquetar = (items: Item[], w: number, e: number) => {
    const filas: Item[][] = [];
    let fila: Item[] = [], usado = 0;
    for (const it of items) {
      const a = anchoDe(it, e);
      if (fila.length && usado + GAP + a > w - 6) { filas.push(fila); fila = []; usado = 0; }
      usado += (fila.length ? GAP : 0) + a; fila.push(it);
    }
    if (fila.length) filas.push(fila);
    return filas;
  };
  const altoFila = (f: Item[], e: number) => Math.max(...f.map((it) => altoDe(it, e)));
  for (let e = eMax; e >= 0.5; e -= 0.01) {
    const filas = empaquetar(pag, ZA.w, e);
    // cuántas filas caben en la zona A
    let alto = 0, nA = 0;
    while (nA < filas.length && alto + (nA ? GAP : 0) + altoFila(filas[nA], e) <= ZA.bottom - ZA.top) { alto += (nA ? GAP : 0) + altoFila(filas[nA], e); nA++; }
    const resto = filas.slice(nA).flat();
    const filasB = resto.length ? empaquetar(resto, ZB.w, e) : [];
    const altoB = filasB.reduce((s, f, k) => s + (k ? GAP : 0) + altoFila(f, e), 0);
    if (altoB > ZB.bottom - ZB.top) continue;
    // Repartir el espacio sobrante entre las filas de la zona A para que la nube llegue de arriba abajo
    const filasA = filas.slice(0, nA);
    const extra = filasA.length > 1 ? (ZA.bottom - ZA.top - alto) / (filasA.length - 1) : 0;
    const out: Fila[] = [];
    let y = ZA.top;
    filasA.forEach((f) => { const h = altoFila(f, e); out.push({items: f, y, h, w: ZA.w}); y += h + GAP + extra; });
    y = ZB.top;
    filasB.forEach((f) => { const h = altoFila(f, e); out.push({items: f, y, h, w: ZB.w}); y += h + GAP; });
    return {e, filas: out};
  }
  throw new Error('Los agradecimientos no caben en la pantalla: añade una pantalla más');
};
const MAQUETAS = TUMULTO.map((pag) => maquetar(pag.map((it, i) => ({...it, i}))));

export const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const dur = sec(SCENES.cierre);
  const inn = interpolate(f, [0, 14], [1920, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const out = interpolate(f, [dur - 14, dur], [0, -1920], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  return (
    <AbsoluteFill style={{transform: `translateY(${inn + out}px)`, background: C.verdeOscuro, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 10, color: C.blanco}}>
        <div style={{fontSize: 32, fontWeight: 800}}>Nuestro viaje 2026</div>
        <div style={{fontSize: 58, fontWeight: 900, lineHeight: 1.05}}>Compañeros de viaje</div>
        <div style={{fontSize: 30, fontWeight: 800, marginTop: 6}}>Gracias por acompañarnos en 2026</div>
      </div>
      {TUMULTO.map((pagina, k) => {
        // «Tumulto»: 3 pantallas de ~4 s; los nombres llegan en desorden y cada fila se estira hasta llenar su ancho.
        const len = Math.floor((dur - 14) / TUMULTO.length);
        const p0 = k * len;
        const p1 = k === TUMULTO.length - 1 ? dur : p0 + len;
        if (f < p0 - 8 || f > p1 + 2) return null;
        const salida = k === TUMULTO.length - 1 ? 1 : interpolate(f, [p1 - 8, p1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const d0 = k === 0 ? 8 : -6;
        const {e, filas} = MAQUETAS[k];
        return (
          <React.Fragment key={k}>
            {filas.map((fila, r) => (
              <div key={r} style={{position: 'absolute', left: 65, width: fila.w, top: fila.y, height: fila.h, display: 'flex', gap: GAP, opacity: salida}}>
                {fila.items.map(({name, orden, i}) => {
                  const a = p0 + d0 + orden * 1.4;
                  const p = interpolate(f, [a, a + 9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6))});
                  return (
                    <div key={name} style={{flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12, padding: `0 ${PAD_X}px`,
                      fontSize: tamBase(name) * e, fontWeight: 800, lineHeight: 1.15, whiteSpace: 'nowrap',
                      // Solo dos colores, alternos: blanco y verde lima
                      background: i % 2 === 0 ? C.blanco : C.lima, color: C.verdeOscuro,
                      opacity: Math.min(1, p * 1.5), transform: `scale(${0.6 + 0.4 * p})`}}>
                      {name}
                    </div>
                  );
                })}
              </div>
            ))}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Aterrizaje ----------
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const dest = interpolate(f, [40, 54], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const logos = interpolate(f, [62, 76], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: BAND_H, background: C.rojo}}>
        <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 14, color: C.blanco, fontSize: 32, fontWeight: 800}}>Nuestro viaje 2026</div>
        <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: SAFE.top + 52, display: 'flex', justifyContent: 'space-between'}}>
          {CIFRAS.map((c, i) => {
            const p = interpolate(f, [4 + i * 6, 34 + i * 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
            return (
              <div key={i} style={{width: 280, color: C.blanco}}>
                <span style={{fontSize: 96, fontWeight: 900, lineHeight: 1}}>{Math.round(c.n * p)}</span>
                <span style={{fontSize: 36, fontWeight: 800, marginLeft: 12}}>{c.label}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 960, width: 1080, height: 960, background: C.rojo}}>
        <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', color: C.blanco, fontSize: 66, fontWeight: 900, opacity: dest, transform: `translateY(${(1 - dest) * 24}px)`}}>
          Próximo destino: 2027
        </div>
        <div style={{position: 'absolute', top: 175, left: 240, width: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 48, opacity: logos}}>
          <Logo src="brand/tur4all/TUR4all_logo_blanco_horizontal.svg" height={96} />
          <div style={{width: 3, height: 76, background: C.blanco}} />
          <Logo src="brand/impulsa-igualdad/derivados/IMP_IG_1_RB_sin_fondo.svg" height={62} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
