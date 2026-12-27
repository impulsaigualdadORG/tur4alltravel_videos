import {Easing} from 'remotion';
import {BEATS, NEIGHBOURS, REGIONS, RegionId, SCENES} from './data';
import {FPS} from './theme';
import {SINCRO} from './locucion';

// Rectángulo donde se encuadra el mapa (dentro de la zona segura, encima de la tarjeta)
export const VIEWPORT = {x: 88, y: 470, w: 904, h: 440};

export type View = {x: number; y: number; k: number}; // centro en unidades Mercator y escala
export type Viewport = {x: number; y: number; w: number; h: number};

const merc = (lon: number, lat: number) => {
  const l = (Math.max(-80, Math.min(80, lat)) * Math.PI) / 180;
  return [(lon * Math.PI) / 180, Math.log(Math.tan(Math.PI / 4 + l / 2))];
};

export const regionView = (id: RegionId, vp: Viewport = VIEWPORT): View => {
  const [a, b, c, d] = REGIONS[id];
  const [x0, y0] = merc(a, b);
  const [x1, y1] = merc(c, d);
  const k = Math.min(vp.w / (x1 - x0), vp.h / (y1 - y0)) * 0.92;
  return {x: (x0 + x1) / 2, y: (y0 + y1) / 2, k};
};

const isNeighbour = (a: RegionId, b: RegionId) => a === b || NEIGHBOURS.some(([p, q]) => (p === a && q === b) || (p === b && q === a));

export const sec = (s: number) => Math.round(s * FPS);

// Movimiento al inicio de cada momento: corto si no cambia la región, más largo si cambia
export const moveSeconds = (i: number) => {
  if (i === 0) return 0.9;
  const a = BEATS[i - 1].region;
  const b = BEATS[i].region;
  if (a === b) return 0.3;
  return isNeighbour(a, b) ? 0.7 : 1.15;
};

export type BeatTiming = {i: number; start: number; moveEnd: number; end: number; via: boolean};

export const JOURNEY_START = sec(SCENES.intro + SCENES.leyenda);

// Toma 3: cada momento entra cuando la voz lo nombra (BEAT_STARTS, generado a partir del audio real).
// El momento dura hasta que entra el siguiente; el último, hasta el cierre.
export const JOURNEY_END = sec(SINCRO.JOURNEY_END_S);
export const TIMINGS: BeatTiming[] = BEATS.map((b, i) => {
  const start = sec(SINCRO.BEAT_STARTS[i]);
  const end = i + 1 < BEATS.length ? sec(SINCRO.BEAT_STARTS[i + 1]) : JOURNEY_END;
  const mv = Math.min(sec(moveSeconds(i)), Math.max(1, end - start - sec(0.6)));
  const via = i > 0 && !isNeighbour(BEATS[i - 1].region, b.region);
  return {i, start, moveEnd: start + mv, end, via};
});
export const CIERRE_START = JOURNEY_END;
export const OUTRO_START = CIERRE_START + sec(SCENES.cierre);
export const TOTAL_FRAMES = OUTRO_START + sec(SCENES.outro);

const ease = Easing.inOut(Easing.cubic);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpView = (a: View, b: View, t: number): View => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  k: Math.exp(lerp(Math.log(a.k), Math.log(b.k), t)),
});


export const beatAt = (frame: number) => {
  if (frame < JOURNEY_START) return -1;
  const idx = TIMINGS.findIndex((t) => frame >= t.start && frame < t.end);
  return idx === -1 ? TIMINGS.length - 1 : idx;
};

// Vista mundial encuadrada en otro rectángulo (versión 16:9): misma escala, centro desplazado
const worldView = (vp: Viewport, world: Viewport): View => {
  const v = regionView('mundo', world);
  return {
    x: v.x + (vp.x + vp.w / 2 - world.x - world.w / 2) / v.k,
    y: v.y + (world.y + world.h / 2 - vp.y - vp.h / 2) / v.k,
    k: v.k,
  };
};

export const viewAt = (frame: number, vp: Viewport = VIEWPORT, world: Viewport = vp): View => {
  const INTRO_VIEW = worldView(vp, world);
  if (frame >= OUTRO_START || frame < JOURNEY_START) return INTRO_VIEW;
  const i = beatAt(frame);
  const tm = TIMINGS[i];
  const to = regionView(BEATS[i].region, vp);
  const from = i === 0 ? INTRO_VIEW : regionView(BEATS[i - 1].region, vp);
  const p = tm.moveEnd === tm.start ? 1 : Math.min(1, Math.max(0, (frame - tm.start) / (tm.moveEnd - tm.start)));
  if (!tm.via) return lerpView(from, to, ease(p));
  // Salto largo: se aleja a la vista mundial y vuelve a acercarse
  return p < 0.5 ? lerpView(from, INTRO_VIEW, ease(p * 2)) : lerpView(INTRO_VIEW, to, ease((p - 0.5) * 2));
};
