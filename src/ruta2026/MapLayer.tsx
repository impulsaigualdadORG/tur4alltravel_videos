import React, {useMemo} from 'react';
import {geoMercator, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import world from 'world-atlas/countries-50m.json';
import {interpolate, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {BEATS, Kind, VISITED_COUNTRIES} from './data';
import {beatAt, JOURNEY_START, OUTRO_START, TIMINGS, View, viewAt, VIEWPORT, Viewport} from './timeline';

const PLANE = 'M0,-22 L5,-8 L22,2 L22,7 L5,2 L4,15 L10,20 L10,24 L0,21 L-10,24 L-10,20 L-4,15 L-5,2 L-22,7 L-22,2 L-5,-8 Z';
export const TICKET_TOP = 950;

// Forma del pin: círculo para paradas y rombo para escalas (no se distingue solo por color)
export const PinShape: React.FC<{kind: Kind; x: number; y: number; r: number}> = ({kind, x, y, r}) =>
  kind === 'parada' ? (
    <g>
      <circle cx={x} cy={y} r={r + 3} fill={C.verdeOscuro} opacity={0.9} />
      <circle cx={x} cy={y} r={r} fill={C.blanco} />
      <circle cx={x} cy={y} r={r * 0.62} fill={C.rojo} />
    </g>
  ) : (
    <g transform={`translate(${x} ${y}) rotate(45)`}>
      <rect x={-r - 3} y={-r - 3} width={2 * r + 6} height={2 * r + 6} fill={C.blanco} />
      <rect x={-r} y={-r} width={2 * r} height={2 * r} fill={C.verdeOscuro} />
      <rect x={-r * 0.38} y={-r * 0.38} width={r * 0.76} height={r * 0.76} fill={C.blanco} />
    </g>
  );

const curve = (a: [number, number], b: [number, number]) => {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const bend = Math.min(160, len * 0.22);
  const c: [number, number] = [mx + (dy / len) * bend * (dx >= 0 ? -1 : 1), my - Math.abs(dx / len) * bend];
  return c;
};
const qPoint = (a: number[], c: number[], b: number[], t: number) => [
  (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
];

// Proyección para un encuadre dado (también la usan las versiones 4 y 5 para colocar elementos)
export const projFor = (v: View, vp: Viewport = VIEWPORT, W = 1080, H = 1920) =>
  geoMercator()
    .center([0, 0])
    .scale(v.k)
    .translate([vp.x + vp.w / 2 - v.k * v.x, vp.y + vp.h / 2 + v.k * v.y])
    .clipExtent([[-60, -60], [W + 60, H + 60]]);

type MapProps = {vp?: Viewport; circle?: {cx: number; cy: number; r: number}; scale?: number; leader?: boolean; width?: number; height?: number; world?: Viewport; sinAntartida?: boolean};

export const MapLayer: React.FC<MapProps> = ({vp = VIEWPORT, circle, scale = 1, leader: withLeader = true, width: W = 1080, height: H = 1920, world: worldVp = vp, sinAntartida = false}) => {
  const frame = useCurrentFrame();
  const land = useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fc = feature(world as any, (world as any).objects.countries) as any;
    return (fc.features as {id: string}[]).filter((c) => !sinAntartida || c.id !== '010');
  }, [sinAntartida]);

  const proj = projFor(viewAt(frame, vp, worldVp), vp, W, H);
  const s = scale;
  const path = geoPath(proj);
  const P = (ll: [number, number]) => proj(ll) as [number, number];

  const outro = frame >= OUTRO_START;
  const cur = outro ? BEATS.length - 1 : beatAt(frame);

  // Rutas: del primer pin de un momento al primero del siguiente
  const routes: React.ReactNode[] = [];
  for (let i = 1; i <= cur; i++) {
    const a = BEATS[i - 1].pins[0].at;
    const b = BEATS[i].pins[0].at;
    if (a[0] === b[0] && a[1] === b[1]) continue;
    const tm = TIMINGS[i];
    const prog = outro ? 1 : Math.min(1, Math.max(0, (frame - tm.start) / Math.max(1, tm.moveEnd - tm.start)));
    if (prog <= 0) continue;
    const A = P(a);
    const B = P(b);
    const Cc = curve(A, B);
    const steps = 28;
    const pts = Array.from({length: steps + 1}, (_, k) => qPoint(A, Cc, B, (k / steps) * prog));
    const d = 'M' + pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L');
    const active = !outro && i === cur && prog < 1;
    // Solo el vuelo actual y los dos anteriores (cada vez más tenues); en el cierre, todos
    const age = cur - i;
    if (!outro && age > 2) continue;
    const op = outro ? 0.45 : [1, 0.5, 0.22][age];
    routes.push(<path key={'r' + i} d={d} fill="none" stroke={C.rojo} strokeWidth={(active || age === 0 ? 6 : 4) * s} strokeLinecap="round" opacity={op} />);
    if (active) {
      const h = qPoint(A, Cc, B, prog);
      const h2 = qPoint(A, Cc, B, Math.min(1, prog + 0.02));
      const ang = (Math.atan2(h2[1] - h[1], h2[0] - h[0]) * 180) / Math.PI + 90;
      routes.push(<path key={'pl' + i} d={PLANE} transform={`translate(${h[0]},${h[1]}) rotate(${ang}) scale(${1.5 * s})`} fill={C.rojo} stroke={C.blanco} strokeWidth={2} />);
    }
  }

  // Pines de los momentos ya vividos
  const pins: React.ReactNode[] = [];
  const activePins: React.ReactNode[] = [];
  for (let i = 0; i <= cur && i >= 0; i++) {
    const tm = TIMINGS[i];
    BEATS[i].pins.forEach((pin, j) => {
      const appear = tm.moveEnd + j * 5;
      if (!outro && frame < appear) return;
      const [x, y] = P(pin.at);
      if (x < -40 || x > W + 40 || y < -40 || y > H + 40) return;
      const isActive = !outro && i === cur;
      if (isActive) {
        const age = frame - appear;
        const pop = interpolate(age, [0, 6, 10], [0.2, 1.25, 1], {extrapolateRight: 'clamp'});
        const ring = interpolate(age, [0, 22], [0, 1], {extrapolateRight: 'clamp'});
        activePins.push(
          <g key={`a${i}-${j}`}>
            {ring < 1 && <circle cx={x} cy={y} r={(18 + 46 * ring) * s} fill="none" stroke={C.rojo} strokeWidth={4 * s} opacity={1 - ring} />}
            <PinShape kind={BEATS[i].kind} x={x} y={y} r={15 * pop * scale} />
          </g>,
        );
      } else {
        pins.push(<PinShape key={`p${i}-${j}`} kind={BEATS[i].kind} x={x} y={y} r={(outro ? 7 : 9) * s} />);
      }
    });
  }

  // Línea guía del pin activo a la tarjeta
  let leader: React.ReactNode = null;
  if (withLeader && !outro && cur >= 0 && frame >= TIMINGS[cur].moveEnd) {
    const [x, y] = P(BEATS[cur].pins[0].at);
    const op = interpolate(frame - TIMINGS[cur].moveEnd, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
    const tx = Math.min(800, Math.max(200, x));
    leader = (
      <g opacity={op}>
        <path d={`M${x},${y + 18} L${tx},${TICKET_TOP - 4}`} stroke={C.verdeOscuro} strokeWidth={3} strokeDasharray="8 7" fill="none" />
        <circle cx={tx} cy={TICKET_TOP - 4} r={6} fill={C.verdeOscuro} />
      </g>
    );
  }

  const fadeIn = interpolate(frame, [JOURNEY_START - 40, JOURNEY_START - 20], [0.55, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      {circle && (
        <defs>
          <clipPath id="mapa-circulo"><circle cx={circle.cx} cy={circle.cy} r={circle.r} /></clipPath>
        </defs>
      )}
      <g clipPath={circle ? 'url(#mapa-circulo)' : undefined}>
        {circle ? <circle cx={circle.cx} cy={circle.cy} r={circle.r} fill={C.mar} /> : <rect width={W} height={H} fill={C.mar} />}
        <g opacity={fadeIn}>
          {land.map((f, idx) => (
            <path key={idx} d={path(f as never) ?? ''} fill={VISITED_COUNTRIES.includes(f.id) ? C.tierraVisitada : C.tierra} stroke={C.frontera} strokeWidth={1.4 * Math.max(0.6, s)} />
          ))}
        </g>
        {leader}
        {routes}
        {pins}
        {activePins}
      </g>
    </svg>
  );
};
