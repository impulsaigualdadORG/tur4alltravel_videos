// Ruta TUR4all 2026 · versión 4 «Foto a sangre» (PROPUESTA, 21/12/2026)
// La foto de cada momento ocupa toda la pantalla; el mapa queda en un círculo arriba a la derecha.
// Las tarjetas sin foto usan un fondo verde con la forma de su tipo (círculo = parada, rombo = escala).
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import {C, FONT, SAFE} from '../theme';
import {Beat, BEATS, CIFRAS, SCENES} from '../data';
import {beatAt, CIERRE_START, JOURNEY_START, OUTRO_START, sec, TIMINGS, TOTAL_FRAMES} from '../timeline';
import {MapLayer} from '../MapLayer';
import {KindIcon, Logo} from '../components';
import {ASPECT} from '../fotosMeta';
import {Cierre, Intro, Leyenda} from '../scenes';
import {Subtitulos} from '../Subtitulos';

const MINI = {cx: 851, cy: 407, r: 118};
const VP_MINI = {x: MINI.cx - 88, y: MINI.cy - 88, w: 176, h: 176};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------- Fondo de cada momento ----------
const Backdrop: React.FC<{beat: Beat | null; t: number}> = ({beat, t}) => {
  if (beat?.photo) {
    const k = 1.03 + 0.07 * Math.min(1, t / 90);
    const aspect = ASPECT[beat.photo] ?? 1;
    if (aspect > 1.05) {
      // Foto horizontal: entera de lado a lado sobre un fondo desenfocado de sí misma (no se recorta a nadie)
      const h = 1080 / aspect;
      const kk = 1 + 0.04 * Math.min(1, t / 90);
      return (
        <AbsoluteFill style={{background: '#000'}}>
          <Img src={staticFile(`ruta2026/fotos/fondo/${beat.photo}`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + 0.05 * Math.min(1, t / 90)})`}} />
          <div style={{position: 'absolute', left: 0, top: 760 - h / 2, width: 1080, height: h, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.45)'}}>
            <Img src={staticFile(`ruta2026/fotos/${beat.photo}`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${kk})`}} />
          </div>
        </AbsoluteFill>
      );
    }
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <Img src={staticFile(`ruta2026/fotos/${beat.photo}`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${k})`}} />
      </AbsoluteFill>
    );
  }
  const rot = t * 0.15;
  return (
    <AbsoluteFill style={{background: C.verdeOscuro}}>
      <svg width={1080} height={1920}>
        <g transform={`translate(540 760) rotate(${beat?.kind === 'escala' ? 45 + rot : rot})`} opacity={0.12}>
          {beat?.kind === 'escala' ? (
            <>
              <rect x={-360} y={-360} width={720} height={720} fill="none" stroke={C.blanco} strokeWidth={70} />
              <rect x={-120} y={-120} width={240} height={240} fill={C.blanco} />
            </>
          ) : (
            <>
              <circle r={400} fill="none" stroke={C.blanco} strokeWidth={70} />
              <circle r={150} fill={C.blanco} />
            </>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const Backdrops: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  if (i < 0) return <Backdrop beat={null} t={f} />;
  const tm = TIMINGS[i];
  const inn = interpolate(f - tm.start, [0, 10], [0, 1], clamp);
  return (
    <>
      {i > 0 && inn < 1 && <Backdrop beat={BEATS[i - 1]} t={f - TIMINGS[i - 1].start} />}
      <AbsoluteFill style={{opacity: inn}}>
        <Backdrop beat={BEATS[i]} t={f - tm.start} />
      </AbsoluteFill>
    </>
  );
};

// Degradados para que el texto blanco se lea sobre cualquier foto
const Scrims: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.25) 22%, rgba(0,0,0,0) 32%, rgba(0,0,0,0.5) 42%, rgba(0,0,0,0.82) 52%, rgba(0,0,0,0.84) 66%, rgba(0,0,0,0.45) 76%, rgba(0,0,0,0.35) 100%)'}} />
);

// ---------- Cabecera: «Nuestro viaje 2026» y el mes ----------
const MonthHeader: React.FC<{title?: string}> = ({title}) => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  const month = title ?? (i >= 0 ? BEATS[i].month : '');
  const changed = !title && i > 0 && BEATS[i - 1].month !== month;
  const t = changed ? interpolate(f - TIMINGS[i].start, [0, 12], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 1;
  const prev = changed ? BEATS[i - 1].month : '';
  const shadow = '0 2px 14px rgba(0,0,0,0.45)';
  return (
    <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 10, fontFamily: FONT, color: C.blanco, textShadow: shadow}}>
      <div style={{fontSize: 32, fontWeight: 800}}>Nuestro viaje 2026</div>
      <div style={{position: 'relative', height: 104, width: 620, overflow: 'hidden', marginTop: 2}}>
        {changed && t < 1 && <div style={{position: 'absolute', fontSize: title ? 64 : 88, fontWeight: 900, lineHeight: '104px', transform: `translateY(${-104 * t}px)`}}>{prev}</div>}
        <div style={{position: 'absolute', fontSize: title ? 64 : 88, fontWeight: 900, lineHeight: '104px', whiteSpace: 'nowrap', transform: `translateY(${104 * (1 - t)}px)`}}>{month}</div>
      </div>
    </div>
  );
};

// ---------- Mapa en círculo ----------
const MiniMap: React.FC = () => {
  const f = useCurrentFrame();
  const show = interpolate(f, [JOURNEY_START - 10, JOURNEY_START + 4], [0, 1], clamp);
  return (
    <AbsoluteFill style={{opacity: show}}>
      <div style={{position: 'absolute', left: MINI.cx - MINI.r - 8, top: MINI.cy - MINI.r - 8, width: 2 * MINI.r + 16, height: 2 * MINI.r + 16, borderRadius: '50%', background: C.blanco, boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}} />
      <MapLayer vp={VP_MINI} circle={MINI} scale={0.55} leader={false} />
    </AbsoluteFill>
  );
};

// ---------- Texto de cada momento ----------
const TitleBlock: React.FC<{beat: Beat; p: number; out: number}> = ({beat, p, out}) => {
  const len = beat.title.length;
  const fs = len > 44 ? 54 : len > 28 ? 64 : len > 16 ? 76 : 88;
  const isParada = beat.kind === 'parada';
  return (
    <div style={{position: 'absolute', left: SAFE.left, width: 780, bottom: 1920 - 1000, fontFamily: FONT, color: C.blanco, opacity: p * out, transform: `translateY(${(1 - p) * 40 - (1 - out) * 30}px)`}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, background: isParada ? C.rojo : C.verdeOscuro, border: isParada ? 'none' : `3px solid ${C.blanco}`, borderRadius: 10, padding: '6px 18px 6px 10px'}}>
        <KindIcon kind={beat.kind} size={38} light />
        <span style={{fontSize: 32, fontWeight: 900, letterSpacing: 2}}>{isParada ? 'PARADA' : 'ESCALA'}</span>
      </div>
      <div style={{fontSize: fs, fontWeight: 900, lineHeight: 1.04, marginTop: 20, textShadow: '0 2px 18px rgba(0,0,0,0.5)'}}>{beat.title}</div>
      {beat.sub && <div style={{fontSize: 36, fontWeight: 800, marginTop: 14}}>{beat.sub}</div>}
      {beat.ai && <div style={{display: 'inline-block', marginTop: 14, background: 'rgba(0,0,0,0.72)', fontSize: 24, fontWeight: 800, padding: '6px 12px', borderRadius: 8}}>Imagen generada con IA</div>}
    </div>
  );
};

const Titles: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  if (i < 0) return null;
  const tm = TIMINGS[i];
  const items: React.ReactNode[] = [];
  if (i > 0 && f < tm.start + 8) {
    const out = interpolate(f - tm.start, [0, 8], [1, 0], clamp);
    items.push(<TitleBlock key={'o' + i} beat={BEATS[i - 1]} p={1} out={out} />);
  }
  const p = interpolate(f - tm.start, [6, 18], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const out = f >= CIERRE_START ? interpolate(f - CIERRE_START, [0, 10], [1, 0], clamp) : 1;
  items.push(<TitleBlock key={'n' + i} beat={BEATS[i]} p={p} out={out} />);
  return <>{items}</>;
};

// ---------- Aterrizaje: mosaico con todas las fotos ----------
const MOSAICO = [
  ...BEATS.filter((b) => b.photo && !b.ai).map((b) => b.photo as string),
  'calarca_2.jpg', 'santarosa.jpg', 'chia_5.jpg', 'valles_2.jpg', 'bucaramanga_1.jpg', 'connect_2.jpg',
];

const OutroMosaico: React.FC = () => {
  const f = useCurrentFrame();
  const cols = 4;
  const rows = 7;
  const tw = 1080 / cols;
  const th = 1920 / rows;
  const dest = interpolate(f, [44, 58], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const logos = interpolate(f, [64, 78], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#111', fontFamily: FONT}}>
      {Array.from({length: cols * rows}, (_, k) => {
        const c = k % cols;
        const r = Math.floor(k / cols);
        const order = (r * 3 + c * 5) % 14;
        const p = interpolate(f, [order * 1.5, order * 1.5 + 12], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
        return (
          <div key={k} style={{position: 'absolute', left: c * tw, top: r * th, width: tw, height: th, overflow: 'hidden', opacity: p, border: '3px solid #111'}}>
            <Img src={staticFile(`ruta2026/fotos/${MOSAICO[(k * 7) % MOSAICO.length]}`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.15 - 0.15 * p})`}} />
          </div>
        );
      })}
      <AbsoluteFill style={{background: 'rgba(0,0,0,0.62)'}} />
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 10, color: C.blanco, fontSize: 32, fontWeight: 800}}>Nuestro viaje 2026</div>
      <div style={{position: 'absolute', left: SAFE.left, top: 360, color: C.blanco}}>
        {CIFRAS.map((c, i) => {
          const p = interpolate(f, [6 + i * 6, 36 + i * 6], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
          return (
            <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 20, opacity: Math.min(1, p * 3), height: 150}}>
              <span style={{fontSize: 150, fontWeight: 900, lineHeight: 1, minWidth: 190}}>{Math.round(c.n * p)}</span>
              <span style={{fontSize: 56, fontWeight: 900}}>{c.label}</span>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, width: 1080, textAlign: 'center', top: 860, opacity: dest, transform: `translateY(${(1 - dest) * 24}px)`}}>
        <div style={{display: 'inline-block', background: C.rojo, color: C.blanco, fontSize: 64, fontWeight: 900, padding: '8px 24px', borderRadius: 12}}>Próximo destino: 2027</div>
      </div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1010, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 44, opacity: logos}}>
        <Logo src="brand/tur4all/TUR4all_logo_blanco_horizontal.svg" height={96} />
        <div style={{width: 3, height: 76, background: C.blanco}} />
        <Logo src="brand/impulsa-igualdad/derivados/IMP_IG_1_RB_sin_fondo.svg" height={62} />
      </div>
    </AbsoluteFill>
  );
};

export const Ruta2026V4: React.FC = () => {
  const [handle] = useState(() => delayRender('Cargando Nunito'));
  useEffect(() => {
    Promise.all(['700', '800', '900'].map((w) => document.fonts.load(`${w} 40px Nunito`))).then(() => continueRender(handle));
  }, [handle]);
  const f = useCurrentFrame();
  const leyendaStart = sec(SCENES.intro);
  return (
    <AbsoluteFill style={{background: C.verdeOscuro}}>
      <Backdrops />
      <Scrims />
      {f >= leyendaStart && f < JOURNEY_START && <MonthHeader title="Así se lee la ruta" />}
      {f >= JOURNEY_START && f < CIERRE_START + 16 && (
        <>
          <MiniMap />
          <MonthHeader />
          <Titles />
        </>
      )}
      <Sequence from={leyendaStart} durationInFrames={JOURNEY_START - leyendaStart} name="Cómo leer la ruta">
        <Leyenda />
      </Sequence>
      <Sequence from={OUTRO_START} durationInFrames={TOTAL_FRAMES - OUTRO_START} name="Aterrizaje">
        <OutroMosaico />
      </Sequence>
      <Sequence from={CIERRE_START} durationInFrames={OUTRO_START - CIERRE_START} name="Compañeros de viaje">
        <Cierre />
      </Sequence>
      {/* Audio: locución del guion 3 (voz «Daniel - Young, Incredibly Natural», ElevenLabs) y música «The Trip» (MarkJuly, Pixabay),
          mezcladas con scripts/ruta2026_locucion.py y scripts/ruta2026_mezcla.py (-14 LUFS, música ~20 dB bajo la voz) */}
      <Audio src={staticFile('ruta2026/audio/mezcla_guion3_the_trip.wav')} />
      {/* Subtítulos por encima de todas las escenas (también del panel «Compañeros de viaje») */}
      <Subtitulos />
      <Sequence from={0} durationInFrames={leyendaStart} name="Despegue">
        <Intro exit="up" />
      </Sequence>
    </AbsoluteFill>
  );
};
