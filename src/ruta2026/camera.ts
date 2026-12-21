import {geoDistance, geoInterpolate} from 'd3-geo';
import {Easing, interpolate} from 'remotion';
import {FPS} from './theme';
import {LonLat, SEGMENTS, TIMING} from './data';

export type Camera = {lon: number; lat: number; zoom: number; cx: number; cy: number; R: number};

const WORLD_START: LonLat = [-62, 22];
const WORLD_JOURNEY: LonLat = [-30, 28];
const ease = Easing.inOut(Easing.cubic);

export const flyFrames = (segIndex: number) => {
  const s = SEGMENTS[segIndex];
  return Math.round(Math.min(1.1, (s.end - s.start) * 0.3) * FPS);
};

const legFrom = (i: number): LonLat => (i === 0 ? WORLD_JOURNEY : SEGMENTS[i - 1].focus);
const zoomFrom = (i: number) => (i === 0 ? 1 : SEGMENTS[i - 1].zoom);

export const legs = SEGMENTS.map((s, i) => ({
  from: legFrom(i),
  to: s.focus,
  startFrame: s.start * FPS,
  dur: flyFrames(i),
}));

export const cameraAt = (frame: number): Camera => {
  const t = frame / FPS;
  const base = {cx: 540, cy: 640, R: 430};
  if (t < SEGMENTS[0].start) {
    const p = interpolate(t, [0, SEGMENTS[0].start], [0, 1], {extrapolateRight: 'clamp'});
    const lon = interpolate(p, [0, 1], [WORLD_START[0], WORLD_JOURNEY[0]]);
    const lat = interpolate(p, [0, 1], [WORLD_START[1], WORLD_JOURNEY[1]]);
    return {lon, lat, zoom: 1, ...base, cy: 1020};
  }
  if (t >= TIMING.outro[0]) {
    const p = (t - TIMING.outro[0]) / (TIMING.outro[1] - TIMING.outro[0]);
    return {lon: -45 + p * 55, lat: 24, zoom: 1, cx: 540, cy: 760, R: 330};
  }
  let i = SEGMENTS.findIndex((s) => t >= s.start && t < s.end);
  if (i < 0) i = SEGMENTS.length - 1;
  const s = SEGMENTS[i];
  const local = frame - s.start * FPS;
  const fly = flyFrames(i);
  const e = ease(Math.min(1, Math.max(0, local / fly)));
  const from = legFrom(i);
  const [lon, lat] = geoInterpolate(from, s.focus)(e);
  const d = geoDistance(from, s.focus);
  const k = Math.min(0.85, d / 1.1);
  const z0 = zoomFrom(i);
  const zLin = Math.exp(Math.log(z0) + (Math.log(s.zoom) - Math.log(z0)) * e);
  const dip = 1 - k * Math.sin(Math.PI * e);
  const zoom = Math.max(0.9, zLin * dip);
  // Ligero avance tras aterrizar para que el mapa no quede estático
  const drift = 1 + 0.04 * Math.max(0, (local - fly) / ((s.end - s.start) * FPS));
  const cy = i === 0 ? 1020 + (base.cy - 1020) * e : base.cy;
  return {lon, lat, zoom: zoom * drift, ...base, cy};
};

// Momento en que aparece cada parada (fotograma absoluto)
export const paradaFrames = () => {
  const out: {name: string; at: LonLat; frame: number; seg: number}[] = [];
  SEGMENTS.forEach((s, i) => {
    const fly = flyFrames(i);
    const n = s.paradas.length;
    if (!n) return;
    const avail = (s.end - s.start) * FPS * 0.62 - fly;
    const step = Math.min(0.6 * FPS, avail / n);
    s.paradas.forEach((p, j) => out.push({...p, frame: Math.round(s.start * FPS + fly + j * step), seg: i}));
  });
  return out;
};
