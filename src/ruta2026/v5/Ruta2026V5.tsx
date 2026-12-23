// Ruta TUR4all 2026 · versión 5 «Mapa protagonista» (PROPUESTA, 21/12/2026)
// Sin banda roja: el mapa ocupa el centro, el mes va en número grande calado y la foto
// aparece en un círculo unido al pin. Los momentos sin foto se cuentan solo con mapa y tarjeta.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import {C, FONT, SAFE} from '../theme';
import {Beat, BEATS, CIFRAS, SCENES} from '../data';
import {VARIANTE} from '../variante';
import {beatAt, CIERRE_START, JOURNEY_START, OUTRO_START, regionView, sec, TIMINGS, TOTAL_FRAMES} from '../timeline';
import {MapLayer, projFor} from '../MapLayer';
import {KindIcon, Logo} from '../components';
import {Cierre, Intro, Leyenda} from '../scenes';
import {Subtitulos} from '../Subtitulos';

// Reparto vertical: cabecera 270–450 · mapa 480–800 · tarjeta (termina en 1000) · aire · subtítulos (terminan en 1250)
const VP = {x: 88, y: 480, w: 904, h: 320};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const NUM: Record<string, string> = {
  Enero: '01', Febrero: '02', Marzo: '03', Abril: '04', Mayo: '05', Junio: '06', Julio: '07',
  Agosto: '08', Septiembre: '09', Octubre: '10', Noviembre: '11', Diciembre: '12',
};

// Velo blanco arriba para que el título se lea sobre el mapa
const TopFade: React.FC = () => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 480, background: 'linear-gradient(180deg, #fff 0%, #fff 78%, rgba(255,255,255,0) 100%)'}} />
);

// ---------- Cabecera: número del mes calado y nombre ----------
const MonthHeader: React.FC<{title?: string}> = ({title}) => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  const month = title ?? (i >= 0 ? BEATS[i].month : '');
  const changed = !title && i > 0 && BEATS[i - 1].month !== month;
  const t = changed ? interpolate(f - TIMINGS[i].start, [0, 14], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 1;
  const prev = changed ? BEATS[i - 1].month : '';
  const num = (m: string, dy: number) => (
    <div style={{position: 'absolute', left: 0, top: 0, fontSize: 230, fontWeight: 900, lineHeight: '230px', color: 'transparent', WebkitTextStroke: `5px ${C.rojo}`, transform: `translateY(${dy}px)`}}>{NUM[m]}</div>
  );
  const name = (m: string, dy: number) => (
    <div style={{position: 'absolute', left: 0, top: 0, fontSize: 84, fontWeight: 900, lineHeight: '100px', color: C.rojo, whiteSpace: 'nowrap', transform: `translateY(${dy}px)`}}>{m}</div>
  );
  if (title) {
    return (
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 20, fontFamily: FONT}}>
        <div style={{color: C.verdeOscuro, fontSize: 32, fontWeight: 800}}>Nuestro viaje 2026</div>
        <div style={{color: C.rojo, fontSize: 80, fontWeight: 900, lineHeight: 1.05}}>{title}</div>
      </div>
    );
  }
  if (!NUM[month]) {
    // Versión por territorio: sin número de mes; el nombre del bloque ocupa la cabecera
    const big = (m: string, dy: number) => (
      <div style={{position: 'absolute', left: 0, top: 0, fontSize: 150, fontWeight: 900, lineHeight: '170px', color: C.rojo, whiteSpace: 'nowrap', transform: `translateY(${dy}px)`}}>{m}</div>
    );
    return (
      <div style={{fontFamily: FONT}}>
        <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 4, color: C.verdeOscuro, fontSize: 32, fontWeight: 800}}>Nuestro viaje 2026</div>
        <div style={{position: 'absolute', left: SAFE.left - 6, top: SAFE.top + 40, width: 960, height: 170, overflow: 'hidden'}}>
          {changed && t < 1 && big(prev, -170 * t)}
          {big(month, 170 * (1 - t))}
        </div>
      </div>
    );
  }
  return (
    <div style={{fontFamily: FONT}}>
      <div style={{position: 'absolute', left: SAFE.left - 8, top: SAFE.top - 20, width: 330, height: 236, overflow: 'hidden'}}>
        {changed && t < 1 && num(prev, -236 * t)}
        {num(month, 236 * (1 - t))}
      </div>
      <div style={{position: 'absolute', left: 430, top: SAFE.top + 36, color: C.verdeOscuro, fontSize: 32, fontWeight: 800}}>Nuestro viaje 2026</div>
      <div style={{position: 'absolute', left: 430, top: SAFE.top + 76, width: 560, height: 100, overflow: 'hidden'}}>
        {changed && t < 1 && name(prev, -100 * t)}
        {name(month, 100 * (1 - t))}
      </div>
    </div>
  );
};

// ---------- Foto en círculo unida al pin ----------
const R = 130;
const badgeFor = (i: number) => {
  const [px, py] = projFor(regionView(BEATS[i].region, VP), VP)(BEATS[i].pins[0].at) as [number, number];
  const bx = px < 540 ? 992 - R - 10 : 88 + R + 10;
  const by = Math.min(665, Math.max(600, py - 40)); // entre la cabecera y la tarjeta
  return {px, py, bx, by};
};

const PhotoBadge: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  if (i < 0) return null;
  const items: React.ReactNode[] = [];
  const draw = (k: number, s: number, lineOp: number) => {
    const b = BEATS[k];
    if (!b.photo) return;
    const {px, py, bx, by} = badgeFor(k);
    const ang = Math.atan2(py - by, px - bx);
    const ex = bx + Math.cos(ang) * (R + 6);
    const ey = by + Math.sin(ang) * (R + 6);
    items.push(
      <React.Fragment key={k}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: lineOp}}>
          <path d={`M${px},${py} L${ex},${ey}`} stroke={C.verdeOscuro} strokeWidth={4} strokeDasharray="9 8" />
          <circle cx={ex} cy={ey} r={7} fill={C.verdeOscuro} />
        </svg>
        <div style={{position: 'absolute', left: bx - R, top: by - R, width: 2 * R, height: 2 * R, borderRadius: '50%', overflow: 'hidden', border: `10px solid ${C.blanco}`, boxShadow: '0 16px 40px rgba(0,0,0,0.25)', transform: `scale(${s})`, background: C.tierra}}>
          <Img src={staticFile(`ruta2026/fotos/${b.photo}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        {b.ai && (
          <div style={{position: 'absolute', left: bx - 150, width: 300, top: by + R + 14, textAlign: 'center', fontFamily: FONT, opacity: s}}>
            <span style={{background: 'rgba(0,0,0,0.75)', color: C.blanco, fontSize: 22, fontWeight: 800, padding: '5px 12px', borderRadius: 8}}>Imagen generada con IA</span>
          </div>
        )}
      </React.Fragment>,
    );
  };
  const tm = TIMINGS[i];
  // La foto anterior se recoge mientras el mapa se mueve
  if (i > 0 && f < tm.start + 8) {
    const s = interpolate(f - tm.start, [0, 8], [1, 0], {...clamp, easing: Easing.in(Easing.cubic)});
    draw(i - 1, s, 0);
  }
  if (f >= tm.moveEnd) {
    const s = interpolate(f - tm.moveEnd, [0, 7, 11], [0.3, 1.06, 1], clamp);
    const lineOp = interpolate(f - tm.moveEnd, [0, 8], [0, 1], clamp);
    const out = f >= CIERRE_START ? interpolate(f - CIERRE_START, [0, 8], [1, 0], clamp) : 1;
    draw(i, s * out, lineOp * out);
  }
  return <>{items}</>;
};

// ---------- Tarjeta inferior ----------
const InfoCard: React.FC<{beat: Beat; p: number; out: number}> = ({beat, p, out}) => {
  const len = beat.title.length;
  const fs = len > 44 ? 38 : len > 28 ? 44 : 52;
  const isParada = beat.kind === 'parada';
  return (
    <div style={{position: 'absolute', left: SAFE.left, width: 760, bottom: 1920 - 1000, fontFamily: FONT, opacity: p * out, transform: `translateY(${(1 - p) * 40 + (1 - out) * 20}px)`}}>
      <div style={{background: C.blanco, borderRadius: 24, padding: '22px 30px 24px', borderLeft: `14px solid ${isParada ? C.rojo : C.verdeOscuro}`, boxShadow: '0 14px 30px rgba(0,0,0,0.16)', color: C.verdeOscuro}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 26, fontWeight: 900, letterSpacing: 2}}>
          <KindIcon kind={beat.kind} size={32} />
          <span>{isParada ? 'PARADA' : 'ESCALA'}</span>
        </div>
        <div style={{fontSize: fs, fontWeight: 900, lineHeight: 1.06, marginTop: 6}}>{beat.title}</div>
        {beat.sub && <div style={{fontSize: 30, fontWeight: 700, marginTop: 6}}>{beat.sub}</div>}
      </div>
    </div>
  );
};

const Cards: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  if (i < 0) return null;
  const tm = TIMINGS[i];
  const items: React.ReactNode[] = [];
  // La tarjeta anterior se queda hasta que entra la nueva: sin huecos
  if (i > 0 && f < tm.moveEnd + 8) {
    const out = interpolate(f, [tm.moveEnd, tm.moveEnd + 8], [1, 0], clamp);
    items.push(<InfoCard key={'o' + i} beat={BEATS[i - 1]} p={1} out={out} />);
  }
  if (f >= tm.moveEnd) {
    const p = interpolate(f - tm.moveEnd, [0, 10], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
    const out = f >= CIERRE_START ? interpolate(f - CIERRE_START, [0, 10], [1, 0], clamp) : 1;
    items.push(<InfoCard key={'n' + i} beat={BEATS[i]} p={p} out={out} />);
  }
  return <>{items}</>;
};

// ---------- Aterrizaje: el mapa del mundo con todas las rutas ----------
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const dest = interpolate(f, [40, 54], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const logos = interpolate(f, [62, 76], [0, 1], clamp);
  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <TopFade />
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 10, color: C.verdeOscuro, fontSize: 32, fontWeight: 800}}>Nuestro viaje 2026</div>
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: SAFE.top + 60, display: 'flex', justifyContent: 'space-between'}}>
        {CIFRAS.map((c, i) => {
          const p = interpolate(f, [4 + i * 6, 34 + i * 6], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
          return (
            <div key={i} style={{width: 280}}>
              <div style={{fontSize: 150, fontWeight: 900, lineHeight: 1, color: 'transparent', WebkitTextStroke: `5px ${C.rojo}`}}>{Math.round(c.n * p)}</div>
              <div style={{fontSize: 40, fontWeight: 900, color: C.verdeOscuro}}>{c.label}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 960, background: C.blanco, borderRadius: 28, padding: '26px 36px', boxShadow: '0 16px 36px rgba(0,0,0,0.16)', borderLeft: `14px solid ${C.rojo}`, opacity: dest, transform: `translateY(${(1 - dest) * 24}px)`}}>
        <div style={{color: C.rojo, fontSize: 66, fontWeight: 900, lineHeight: 1, textAlign: 'center'}}>Próximo destino: 2027</div>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 44, marginTop: 26, opacity: logos}}>
          <Logo src="brand/tur4all/TUR4all_logo_color_vectorial.svg" height={130} />
          <div style={{width: 3, height: 100, background: C.verdeOscuro}} />
          <Logo src="brand/impulsa-igualdad/derivados/IMP_IG_1_RGB_recortado.svg" height={78} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Ruta2026V5: React.FC = () => {
  const [handle] = useState(() => delayRender('Cargando Nunito'));
  useEffect(() => {
    Promise.all(['700', '800', '900'].map((w) => document.fonts.load(`${w} 40px Nunito`))).then(() => continueRender(handle));
  }, [handle]);
  const f = useCurrentFrame();
  const leyendaStart = sec(SCENES.intro);
  return (
    <AbsoluteFill style={{background: C.blanco}}>
      <MapLayer vp={VP} scale={1.15} leader={false} />
      {f < OUTRO_START && <TopFade />}
      {f >= leyendaStart && f < JOURNEY_START && <MonthHeader title="Así se lee la ruta" />}
      {f >= JOURNEY_START && f < OUTRO_START && <MonthHeader />}
      {f >= JOURNEY_START && f < CIERRE_START + 16 && (
        <>
          <PhotoBadge />
          <Cards />
        </>
      )}
      <Sequence from={leyendaStart} durationInFrames={JOURNEY_START - leyendaStart} name="Cómo leer la ruta">
        <Leyenda />
      </Sequence>
      <Sequence from={OUTRO_START} durationInFrames={TOTAL_FRAMES - OUTRO_START} name="Aterrizaje">
        <Outro />
      </Sequence>
      <Sequence from={CIERRE_START} durationInFrames={OUTRO_START - CIERRE_START} name="Compañeros de viaje">
        <Cierre />
      </Sequence>
      {/* Audio: locución del guion 3 (voz «Daniel - Young, Incredibly Natural», ElevenLabs) y música «The Trip» (MarkJuly, Pixabay),
          mezcladas con scripts/ruta2026_locucion.py y scripts/ruta2026_mezcla.py (-14 LUFS, música ~20 dB bajo la voz) */}
      <Audio src={staticFile(`ruta2026/audio/mezcla_${VARIANTE}.wav`)} />
      {/* Subtítulos por encima de todas las escenas (también del panel «Compañeros de viaje») */}
      <Subtitulos centrado bottom={1400} ancho={740} />
      <Sequence from={0} durationInFrames={leyendaStart} name="Despegue">
        <Intro exit="up" />
      </Sequence>
    </AbsoluteFill>
  );
};
