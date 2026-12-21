import React, {useMemo} from 'react';
import {geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import world from 'world-atlas/countries-50m.json';
import {interpolate, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {SEGMENTS, VISITED_COUNTRIES} from './data';
import {cameraAt, legs, paradaFrames} from './camera';

const PLANE = 'M0,-22 L5,-8 L22,2 L22,7 L5,2 L4,15 L10,20 L10,24 L0,21 L-10,24 L-10,20 L-4,15 L-5,2 L-22,7 L-22,2 L-5,-8 Z';

export const Globe: React.FC<{showRoute?: boolean; showPins?: boolean; opacity?: number}> = ({
  showRoute = true,
  showPins = true,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const land = useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fc = feature(world as any, (world as any).objects.countries) as any;
    return fc.features as {id: string}[];
  }, []);
  const pins = useMemo(() => paradaFrames(), []);
  const escalas = useMemo(
    () =>
      SEGMENTS.flatMap((s) =>
        s.stamps.filter((st) => st.at).map((st, j) => ({at: st.at!, frame: s.start * 30 + 30 + j * 20})),
      ),
    [],
  );

  const cam = cameraAt(frame);
  const proj = geoOrthographic()
    .scale(cam.R * cam.zoom)
    .translate([cam.cx, cam.cy])
    .rotate([-cam.lon, -cam.lat])
    .clipAngle(90);
  const path = geoPath(proj);
  const center: [number, number] = [cam.lon, cam.lat];
  const visible = (p: [number, number]) => geoDistance(p, center) < Math.PI / 2 - 0.02;

  const legPaths = legs.map((l, i) => {
    const p = Math.min(1, Math.max(0, (frame - l.startFrame) / l.dur));
    if (p <= 0) return null;
    const interp = geoInterpolate(l.from, l.to);
    const pts = Array.from({length: 40}, (_, k) => interp((k / 39) * p));
    const d = path({type: 'LineString', coordinates: pts} as never);
    let plane: React.ReactNode = null;
    if (p > 0 && p < 1) {
      const a = proj(interp(p));
      const b = proj(interp(Math.min(1, p + 0.02)));
      if (a && b && visible(interp(p))) {
        const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + 90;
        plane = (
          <path d={PLANE} transform={`translate(${a[0]},${a[1]}) rotate(${ang}) scale(1.6)`} fill={C.blanco} stroke={C.verdeOscuro} strokeWidth={1.5} />
        );
      }
    }
    return (
      <g key={i}>
        {d && <path d={d} fill="none" stroke={C.blanco} strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round" opacity={p < 1 ? 1 : 0.55} />}
        {plane}
      </g>
    );
  });

  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity}}>
      <circle cx={cam.cx} cy={cam.cy} r={cam.R * cam.zoom} fill="#E60000" />
      <path d={path(geoGraticule10()) ?? ''} fill="none" stroke="#FF4A4A" strokeWidth={1} opacity={0.5} />
      {land.map((f, idx) => {
        const isVisited = VISITED_COUNTRIES.includes(f.id);
        return (
          <path
            key={idx}
            d={path(f as never) ?? ''}
            fill={isVisited ? C.blanco : 'rgba(255,255,255,0.28)'}
            stroke="#FF6B6B"
            strokeWidth={0.8}
          />
        );
      })}
      {showRoute && legPaths}
      {showPins &&
        escalas.map((e, i) => {
          if (frame < e.frame || !visible(e.at)) return null;
          const xy = proj(e.at);
          if (!xy) return null;
          const s = interpolate(frame - e.frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
          return <rect key={'e' + i} x={xy[0] - 9 * s} y={xy[1] - 9 * s} width={18 * s} height={18 * s} transform={`rotate(45 ${xy[0]} ${xy[1]})`} fill={C.cian} stroke={C.blanco} strokeWidth={3} />;
        })}
      {showPins &&
        pins.map((p, i) => {
          if (frame < p.frame || !visible(p.at)) return null;
          const xy = proj(p.at);
          if (!xy) return null;
          const age = frame - p.frame;
          const s = interpolate(age, [0, 6, 10], [0, 1.35, 1], {extrapolateRight: 'clamp'});
          const ring = interpolate(age, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
          return (
            <g key={'p' + i}>
              {ring < 1 && <circle cx={xy[0]} cy={xy[1]} r={14 + 40 * ring} fill="none" stroke={C.blanco} strokeWidth={4} opacity={1 - ring} />}
              <circle cx={xy[0]} cy={xy[1]} r={12 * s} fill={C.verdeOscuro} stroke={C.blanco} strokeWidth={4} />
            </g>
          );
        })}
    </svg>
  );
};
