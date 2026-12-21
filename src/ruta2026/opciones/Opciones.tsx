// PROPUESTAS DE DISEÑO (21/12/2026) · cinco direcciones visuales para elegir antes del render.
// Mismo momento en todas: febrero, Eje Cafetero (Salento, Santa Rosa de Cabal y Calarcá).
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Img, staticFile} from 'remotion';
import {geoMercator, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import world from 'world-atlas/countries-50m.json';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import {C, FONT} from '../theme';

type LL = [number, number];
const PINS: {n: string; at: LL}[] = [
  {n: 'Salento', at: [-75.57, 4.64]},
  {n: 'Santa Rosa de Cabal', at: [-75.62, 4.87]},
  {n: 'Calarcá', at: [-75.64, 4.53]},
];
const BOG: LL = [-74.07, 4.71];
const OTHERS: LL[] = [BOG, [-74.8, 10.96], [-76.53, 3.45]];
const PHOTO = 'ruta2026/fotos/salento_3.jpg';
const TITLE = 'Salento, Santa Rosa de Cabal y Calarcá';

const useLand = () =>
  useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fc = feature(world as any, (world as any).objects.countries) as any;
    return fc.features as {id: string}[];
  }, []);

// Mapa estático de Colombia encuadrado en una caja
const MapBox: React.FC<{x: number; y: number; w: number; h: number; land: string; sea: string; visited: string; border: string; route: string; pin: (x: number, y: number, k: number) => React.ReactNode; bounds?: [LL, LL]; clip?: 'circle'; routeWidth?: number; dashed?: boolean}> = ({x, y, w, h, land, sea, visited, border, route, pin, bounds = [[-79.5, 1.2], [-66.8, 12]], clip, routeWidth = 6, dashed}) => {
  const features = useLand();
  const proj = geoMercator().fitExtent([[x, y], [x + w, y + h]], {type: 'MultiPoint', coordinates: bounds} as never).clipExtent([[x - 400, y - 400], [x + w + 400, y + h + 400]]);
  const path = geoPath(proj);
  const P = (ll: LL) => proj(ll) as [number, number];
  const a = P(BOG);
  const b = P(PINS[0].at);
  const cx = (a[0] + b[0]) / 2 + 40;
  const cy = Math.min(a[1], b[1]) - 120;
  const id = `clip${x}${y}`;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <defs>
        <clipPath id={id}>{clip === 'circle' ? <circle cx={x + w / 2} cy={y + h / 2} r={Math.min(w, h) / 2} /> : <rect x={x} y={y} width={w} height={h} rx={24} />}</clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={sea} />
        {features.map((f, i) => (
          <path key={i} d={path(f as never) ?? ''} fill={f.id === '170' ? visited : land} stroke={border} strokeWidth={1.5} />
        ))}
        <path d={`M${a[0]},${a[1]} Q${cx},${cy} ${b[0]},${b[1]}`} stroke={route} strokeWidth={routeWidth} fill="none" strokeLinecap="round" strokeDasharray={dashed ? '2 14' : undefined} />
        {OTHERS.map((o, i) => {
          const q = P(o);
          return <circle key={i} cx={q[0]} cy={q[1]} r={8} fill={route} opacity={0.45} />;
        })}
        {PINS.map((p, i) => {
          const q = P(p.at);
          return <g key={i}>{pin(q[0] + (i - 1) * 10, q[1] + (i - 1) * 16, i)}</g>;
        })}
      </g>
    </svg>
  );
};

const ParadaPin = (stroke: string) => (x: number, y: number) => (
  <g>
    <circle cx={x} cy={y} r={19} fill={stroke} />
    <circle cx={x} cy={y} r={15} fill={C.blanco} />
    <circle cx={x} cy={y} r={9} fill={C.rojo} />
  </g>
);

// ---------- 1 · Tarjeta de embarque ----------
const Embarque: React.FC = () => (
  <AbsoluteFill style={{background: '#F3F1EC', fontFamily: FONT}}>
    {/* Retícula de puntos de fondo */}
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs>
        <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#D9D5CC" /></pattern>
      </defs>
      <rect width={1080} height={1920} fill="url(#dots)" />
    </svg>
    <div style={{position: 'absolute', left: 88, top: 270, width: 904, height: 980, background: C.blanco, borderRadius: 34, boxShadow: '0 30px 60px rgba(0,0,0,0.15)', overflow: 'hidden'}}>
      <div style={{background: C.rojo, height: 200, padding: '30px 40px', color: C.blanco, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
        <div>
          <div style={{fontSize: 26, fontWeight: 800, letterSpacing: 3}}>TARJETA DE EMBARQUE · 2026</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 16}}>
            <div style={{fontSize: 92, fontWeight: 900, lineHeight: 1}}>BOG</div>
            <svg width={90} height={40}><path d="M0 20 H70 M55 6 L80 20 L55 34" stroke={C.blanco} strokeWidth={6} fill="none" strokeLinecap="round" /></svg>
            <div style={{fontSize: 92, fontWeight: 900, lineHeight: 1}}>EJE</div>
          </div>
        </div>
        <Img src={staticFile('brand/tur4all/TUR4all_logo_blanco_horizontal.svg')} style={{height: 70, marginTop: 8}} />
      </div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '26px 40px 10px', color: C.verdeOscuro}}>
        {[['MES', 'Febrero'], ['TIPO', 'Parada'], ['DESTINOS', '3']].map(([k, v]) => (
          <div key={k}>
            <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 2, opacity: 0.85}}>{k}</div>
            <div style={{fontSize: 44, fontWeight: 900}}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{margin: '10px 40px', height: 330, borderRadius: 20, overflow: 'hidden'}}>
        <Img src={staticFile(PHOTO)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{padding: '10px 40px', color: C.verdeOscuro, fontSize: 46, fontWeight: 900, lineHeight: 1.08}}>{TITLE}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 820, borderTop: `4px dashed ${C.verdeOscuro}`, opacity: 0.5}} />
      <div style={{position: 'absolute', left: -26, top: 796, width: 52, height: 52, borderRadius: 26, background: '#F3F1EC'}} />
      <div style={{position: 'absolute', right: -26, top: 796, width: 52, height: 52, borderRadius: 26, background: '#F3F1EC'}} />
    </div>
    <MapBox x={128} y={1100} w={560} h={130} land="#E4E6E8" sea="#FFFFFF" visited="#C9EEF4" border="#FFFFFF" route={C.rojo} pin={ParadaPin(C.verdeOscuro)} />
    <div style={{position: 'absolute', left: 720, top: 1110, color: C.verdeOscuro, fontSize: 30, fontWeight: 800, lineHeight: 1.2}}>Eje Cafetero<br />Colombia</div>
  </AbsoluteFill>
);

// ---------- 2 · Panel de salidas ----------
const Panel: React.FC = () => {
  const rows = [
    ['ENE', 'MADRID', 'FITUR4all', 'Escala'],
    ['FEB', 'BÉLGICA', 'VisitFlandes', 'Escala'],
    ['FEB', 'COLOMBIA', 'Proyecto país', 'Parada'],
    ['FEB', 'EJE CAFETERO', 'Salento · Calarcá', 'Parada'],
  ];
  return (
    <AbsoluteFill style={{background: '#0B3B35', fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 88, top: 290, color: C.blanco}}>
        <div style={{fontSize: 30, fontWeight: 800, color: C.lima}}>Nuestro viaje 2026</div>
        <div style={{fontSize: 96, fontWeight: 900, lineHeight: 1}}>Salidas</div>
      </div>
      <div style={{position: 'absolute', left: 88, top: 450, width: 904}}>
        <div style={{display: 'grid', gridTemplateColumns: '110px 1fr 160px', gap: 10, color: C.lima, fontSize: 22, fontWeight: 900, letterSpacing: 2, padding: '0 18px 10px'}}>
          <span>MES</span><span>DESTINO</span><span>TIPO</span>
        </div>
        {rows.map((r, i) => {
          const cur = i === rows.length - 1;
          return (
            <div key={i} style={{display: 'grid', gridTemplateColumns: '110px 1fr 160px', gap: 10, alignItems: 'center', background: cur ? C.blanco : 'rgba(255,255,255,0.08)', color: cur ? C.verdeOscuro : C.blanco, borderRadius: 12, padding: '8px 18px', marginBottom: 8, fontSize: 30, fontWeight: 900, borderLeft: cur ? `12px solid ${C.rojo}` : '12px solid transparent'}}>
              <span>{r[0]}</span>
              <span>{r[1]}<span style={{display: 'block', fontSize: 22, fontWeight: 700, opacity: 0.9}}>{r[2]}</span></span>
              <span style={{fontSize: 26}}>{r[3] === 'Parada' ? '● ' : '◆ '}{r[3]}</span>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 88, top: 930, width: 520, height: 310, borderRadius: 20, overflow: 'hidden', border: `6px solid ${C.blanco}`}}>
        <Img src={staticFile(PHOTO)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <MapBox x={650} y={930} w={310} h={310} clip="circle" land="#1D5A52" sea="#0B3B35" visited="#2E8578" border="#0B3B35" route={C.lima} pin={(x, y) => <g><circle cx={x} cy={y} r={16} fill={C.blanco} /><circle cx={x} cy={y} r={9} fill={C.rojo} /></g>} />
    </AbsoluteFill>
  );
};

// ---------- 3 · Cuaderno de viaje ----------
const Cuaderno: React.FC = () => (
  <AbsoluteFill style={{background: '#FBF8F1', fontFamily: FONT}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 H0 V40" fill="none" stroke="#E9E2D2" strokeWidth="2" /></pattern></defs>
      <rect width={1080} height={1920} fill="url(#grid)" />
    </svg>
    <MapBox x={60} y={560} w={960} h={700} land="#E6DCC6" sea="#FBF8F1" visited="#F6CDBB" border="#FBF8F1" route={C.rojo} dashed routeWidth={8} pin={ParadaPin(C.verdeOscuro)} />
    <div style={{position: 'absolute', left: 88, top: 290}}>
      <div style={{color: C.verdeOscuro, fontSize: 30, fontWeight: 800}}>Nuestro viaje 2026</div>
      <div style={{color: C.rojo, fontSize: 120, fontWeight: 900, lineHeight: 1}}>Febrero</div>
    </div>
    {/* Polaroid */}
    <div style={{position: 'absolute', left: 120, top: 520, width: 470, background: C.blanco, padding: '18px 18px 26px', transform: 'rotate(-4deg)', boxShadow: '0 18px 40px rgba(0,0,0,0.18)'}}>
      <div style={{position: 'absolute', left: 170, top: -22, width: 130, height: 44, background: 'rgba(228,237,152,0.85)', transform: 'rotate(3deg)'}} />
      <Img src={staticFile(PHOTO)} style={{width: '100%', height: 380, objectFit: 'cover'}} />
      <div style={{color: C.verdeOscuro, fontSize: 34, fontWeight: 900, marginTop: 14, lineHeight: 1.1}}>Eje Cafetero</div>
    </div>
    {/* Sello */}
    <div style={{position: 'absolute', left: 600, top: 980, width: 330, height: 200, border: `6px solid ${C.rojo}`, borderRadius: 18, transform: 'rotate(-8deg)', color: C.rojo, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.75)'}}>
      <div style={{fontSize: 24, fontWeight: 900, letterSpacing: 4}}>PARADA</div>
      <div style={{fontSize: 52, fontWeight: 900, lineHeight: 1}}>FEB 2026</div>
      <div style={{fontSize: 24, fontWeight: 900, letterSpacing: 2}}>COLOMBIA</div>
    </div>
    <div style={{position: 'absolute', left: 88, top: 1100, width: 520, color: C.verdeOscuro, fontSize: 40, fontWeight: 900, lineHeight: 1.12, background: 'rgba(251,248,241,0.9)', padding: '8px 0'}}>{TITLE}</div>
  </AbsoluteFill>
);

// ---------- 4 · Foto a sangre (editorial) ----------
const Editorial: React.FC = () => (
  <AbsoluteFill style={{fontFamily: FONT, background: '#000'}}>
    <Img src={staticFile(PHOTO)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.82) 72%, rgba(0,0,0,0.9) 100%)'}} />
    <div style={{position: 'absolute', left: 88, top: 290, color: C.blanco}}>
      <div style={{fontSize: 30, fontWeight: 800}}>Nuestro viaje 2026</div>
      <div style={{fontSize: 30, fontWeight: 900, background: C.rojo, display: 'inline-block', padding: '6px 16px', borderRadius: 8, marginTop: 10}}>● PARADA · FEBRERO</div>
    </div>
    <div style={{position: 'absolute', left: 726, top: 282, width: 250, height: 250, borderRadius: 125, background: C.blanco, boxShadow: '0 10px 30px rgba(0,0,0,0.35)'}} />
    <MapBox x={736} y={292} w={230} h={230} clip="circle" land="#E4E6E8" sea="#FFFFFF" visited="#C9EEF4" border="#FFFFFF" route={C.rojo} pin={ParadaPin(C.verdeOscuro)} />
    <div style={{position: 'absolute', left: 88, top: 930, width: 760, color: C.blanco}}>
      <div style={{width: 120, height: 10, background: C.rojo, marginBottom: 24}} />
      <div style={{fontSize: 76, fontWeight: 900, lineHeight: 1.02}}>{TITLE}</div>
      <div style={{fontSize: 36, fontWeight: 800, marginTop: 14}}>Eje Cafetero · Colombia</div>
    </div>
  </AbsoluteFill>
);

// ---------- 5 · Mapa protagonista, sin banda ----------
const LeaderToPhoto: React.FC = () => {
  const proj = geoMercator().fitExtent([[-60, 380], [1140, 1360]], {type: 'MultiPoint', coordinates: [[-80, 0], [-70, 12]]} as never);
  const [px, py] = proj(PINS[0].at) as [number, number];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <path d={`M${px + 14},${py - 14} L${700},${800}`} stroke={C.verdeOscuro} strokeWidth={4} strokeDasharray="8 8" />
    </svg>
  );
};
const MapaHero: React.FC = () => (
  <AbsoluteFill style={{background: C.blanco, fontFamily: FONT}}>
    <MapBox x={-60} y={380} w={1200} h={980} land="#E4E6E8" sea="#FFFFFF" visited="#C9EEF4" border="#FFFFFF" route={C.rojo} routeWidth={8} bounds={[[-80, 0], [-70, 12]]} pin={ParadaPin(C.verdeOscuro)} />
    {/* Mes en número grande calado */}
    <div style={{position: 'absolute', left: 70, top: 250, fontSize: 250, fontWeight: 900, lineHeight: 1, color: 'transparent', WebkitTextStroke: `5px ${C.rojo}`}}>02</div>
    <div style={{position: 'absolute', left: 430, top: 300, color: C.verdeOscuro}}>
      <div style={{fontSize: 30, fontWeight: 800}}>Nuestro viaje 2026</div>
      <div style={{fontSize: 84, fontWeight: 900, lineHeight: 1, color: C.rojo}}>Febrero</div>
    </div>
    {/* Foto en círculo unida al pin */}
    <LeaderToPhoto />
    <div style={{position: 'absolute', left: 620, top: 520, width: 330, height: 330, borderRadius: 165, overflow: 'hidden', border: `10px solid ${C.blanco}`, boxShadow: '0 16px 40px rgba(0,0,0,0.22)'}}>
      <Img src={staticFile(PHOTO)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
    <div style={{position: 'absolute', left: 88, top: 1060, width: 760, background: C.blanco, borderRadius: 24, padding: '24px 30px', boxShadow: '0 14px 30px rgba(0,0,0,0.14)', borderLeft: `14px solid ${C.rojo}`}}>
      <div style={{color: C.verdeOscuro, fontSize: 26, fontWeight: 900, letterSpacing: 2}}>● PARADA · EJE CAFETERO</div>
      <div style={{color: C.verdeOscuro, fontSize: 48, fontWeight: 900, lineHeight: 1.08, marginTop: 6}}>{TITLE}</div>
    </div>
  </AbsoluteFill>
);

export const Opciones: React.FC<{opcion: number}> = ({opcion}) => {
  const [h] = useState(() => delayRender('fuentes'));
  useEffect(() => {
    Promise.all(['700', '800', '900'].map((w) => document.fonts.load(`${w} 40px Nunito`))).then(() => continueRender(h));
  }, [h]);
  return [<Embarque key={1} />, <Panel key={2} />, <Cuaderno key={3} />, <Editorial key={4} />, <MapaHero key={5} />][opcion - 1];
};
