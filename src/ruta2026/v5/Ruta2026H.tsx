// Ruta TUR4all 2026 · versión 5 en horizontal 16:9 (1920 × 1080) para LinkedIn y YouTube (27/12/2026).
// Mismo contenido, textos, fotos, tiempos y audio que la V5 vertical aprobada; solo cambia la composición:
//   columna izquierda (mes o bloque y tarjeta) · mapa en el centro · foto a la derecha · subtítulos abajo.
// Normas: márgenes de 96 px a los lados y 60 px arriba; nada importante por debajo de y 1000 (controles del
// reproductor); subtítulos de 56 px porque en el móvil el vídeo horizontal se ve muy reducido.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import {C, FONT} from '../theme';
import {Beat, BEATS, CIFRAS, SCENES} from '../data';
import {VARIANTE} from '../variante';
import {beatAt, CIERRE_START, JOURNEY_START, OUTRO_START, regionView, sec, TIMINGS, TOTAL_FRAMES} from '../timeline';
import {MapLayer, projFor} from '../MapLayer';
import {KindIcon, Logo} from '../components';
import {FlapWord, GAP, maquetar, PAD_X, TUMULTO} from '../scenes';
import {Subtitulos} from '../Subtitulos';

const W = 1920, H = 1080;
const M = 96; // margen lateral
const COL = 640; // ancho de la columna de texto
const VP = {x: 780, y: 80, w: 640, h: 720};
const MUNDO = {x: 800, y: 50, w: 1024, h: 640};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const NUM: Record<string, string> = {
  Enero: '01', Febrero: '02', Marzo: '03', Abril: '04', Mayo: '05', Junio: '06', Julio: '07',
  Agosto: '08', Septiembre: '09', Octubre: '10', Noviembre: '11', Diciembre: '12',
};

// Velo blanco a la izquierda para que la columna de texto se lea sobre el mapa
const SideFade: React.FC = () => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 940, height: H, background: 'linear-gradient(90deg, #fff 0%, #fff 72%, rgba(255,255,255,0) 100%)'}} />
);

const Rotulo: React.FC<{top?: number; left?: number}> = ({top = 64, left = M}) => (
  <div style={{position: 'absolute', left, top, color: C.verdeOscuro, fontSize: 36, fontWeight: 800, whiteSpace: 'nowrap'}}>Nuestro viaje 2026</div>
);

// ---------- Cabecera ----------
const Header: React.FC<{title?: string}> = ({title}) => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  if (title) {
    return (
      <div style={{fontFamily: FONT}}>
        <Rotulo top={150} />
        <div style={{position: 'absolute', left: M, top: 196, color: C.rojo, fontSize: 92, fontWeight: 900, lineHeight: 1.05, whiteSpace: 'nowrap'}}>{title}</div>
      </div>
    );
  }
  const month = i >= 0 ? BEATS[i].month : '';
  const changed = i > 0 && BEATS[i - 1].month !== month;
  const t = changed ? interpolate(f - TIMINGS[i].start, [0, 14], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 1;
  const prev = changed ? BEATS[i - 1].month : '';
  const rueda = (h: number, st: React.CSSProperties, txt: (m: string) => string) => {
    const uno = (m: string, dy: number) => (
      <div style={{position: 'absolute', left: 4, top: 0, fontWeight: 900, lineHeight: `${h}px`, whiteSpace: 'nowrap', transform: `translateY(${dy}px)`, ...st}}>{txt(m)}</div>
    );
    return <>{changed && t < 1 && uno(prev, -h * t)}{uno(month, h * (1 - t))}</>;
  };
  if (!NUM[month]) {
    return (
      <div style={{fontFamily: FONT}}>
        <Rotulo top={110} />
        <div style={{position: 'absolute', left: M - 12, top: 152, width: COL + 60, height: 190, overflow: 'hidden'}}>
          {rueda(190, {fontSize: 164, color: C.rojo}, (m) => m)}
        </div>
      </div>
    );
  }
  return (
    <div style={{fontFamily: FONT}}>
      <div style={{position: 'absolute', left: M - 10, top: 110, width: 262, height: 220, overflow: 'hidden'}}>
        {rueda(220, {fontSize: 206, color: 'transparent', WebkitTextStroke: `5px ${C.rojo}`}, (m) => NUM[m])}
      </div>
      <Rotulo top={150} left={362} />
      <div style={{position: 'absolute', left: 358, top: 198, width: 440, height: 96, overflow: 'hidden'}}>
        {rueda(96, {fontSize: 74, color: C.rojo}, (m) => m)}
      </div>
    </div>
  );
};

// ---------- Foto en círculo unida al pin (columna derecha) ----------
const R = 196;
const BX = W - M - R;
const badgeFor = (i: number) => {
  const [px, py] = projFor(regionView(BEATS[i].region, VP), VP, W, H)(BEATS[i].pins[0].at) as [number, number];
  return {px, py, by: Math.min(560, Math.max(320, py - 30))};
};

const PhotoBadge: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  if (i < 0) return null;
  const items: React.ReactNode[] = [];
  const draw = (k: number, s: number, lineOp: number) => {
    const b = BEATS[k];
    if (!b.photo) return;
    const {px, py, by} = badgeFor(k);
    const ang = Math.atan2(py - by, px - BX);
    const ex = BX + Math.cos(ang) * (R + 6);
    const ey = by + Math.sin(ang) * (R + 6);
    items.push(
      <React.Fragment key={k}>
        <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: lineOp}}>
          <path d={`M${px},${py} L${ex},${ey}`} stroke={C.verdeOscuro} strokeWidth={4} strokeDasharray="9 8" />
          <circle cx={ex} cy={ey} r={7} fill={C.verdeOscuro} />
        </svg>
        <div style={{position: 'absolute', boxSizing: 'border-box', left: BX - R, top: by - R, width: 2 * R, height: 2 * R, borderRadius: '50%', overflow: 'hidden', border: `12px solid ${C.blanco}`, boxShadow: '0 16px 40px rgba(0,0,0,0.25)', transform: `scale(${s})`, background: C.tierra}}>
          <Img src={staticFile(`ruta2026/fotos/${b.photo}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        {b.ai && (
          <div style={{position: 'absolute', left: BX - 220, width: 440, top: by + R + 16, textAlign: 'center', fontFamily: FONT, opacity: s}}>
            <span style={{background: 'rgba(0,0,0,0.75)', color: C.blanco, fontSize: 28, fontWeight: 800, padding: '6px 14px', borderRadius: 8}}>Imagen generada con IA</span>
          </div>
        )}
      </React.Fragment>,
    );
  };
  const tm = TIMINGS[i];
  if (i > 0 && f < tm.start + 8) {
    draw(i - 1, interpolate(f - tm.start, [0, 8], [1, 0], {...clamp, easing: Easing.in(Easing.cubic)}), 0);
  }
  if (f >= tm.moveEnd) {
    const s = interpolate(f - tm.moveEnd, [0, 7, 11], [0.3, 1.06, 1], clamp);
    const lineOp = interpolate(f - tm.moveEnd, [0, 8], [0, 1], clamp);
    const out = f >= CIERRE_START ? interpolate(f - CIERRE_START, [0, 8], [1, 0], clamp) : 1;
    draw(i, s * out, lineOp * out);
  }
  return <>{items}</>;
};

// ---------- Tarjeta ----------
const InfoCard: React.FC<{beat: Beat; p: number; out: number}> = ({beat, p, out}) => {
  const len = beat.title.length;
  const fs = len > 44 ? 46 : len > 28 ? 52 : 62;
  const isParada = beat.kind === 'parada';
  return (
    <div style={{position: 'absolute', left: M, width: COL, top: 400, fontFamily: FONT, opacity: p * out, transform: `translateY(${(1 - p) * 40 + (1 - out) * 20}px)`}}>
      <div style={{background: C.blanco, borderRadius: 24, padding: '28px 34px 32px', borderLeft: `16px solid ${isParada ? C.rojo : C.verdeOscuro}`, boxShadow: '0 14px 30px rgba(0,0,0,0.16)', color: C.verdeOscuro}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 32, fontWeight: 900, letterSpacing: 2}}>
          <KindIcon kind={beat.kind} size={40} />
          <span>{isParada ? 'PARADA' : 'ESCALA'}</span>
        </div>
        <div style={{fontSize: fs, fontWeight: 900, lineHeight: 1.08, marginTop: 10, textWrap: 'balance'}}>{beat.title}</div>
        {beat.sub && <div style={{fontSize: 36, fontWeight: 700, lineHeight: 1.2, marginTop: 10, textWrap: 'balance'}}>{beat.sub.replace('EE. UU.', 'EE.\u00a0UU.')}</div>}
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
  if (i > 0 && f < tm.moveEnd + 8) {
    items.push(<InfoCard key={'o' + i} beat={BEATS[i - 1]} p={1} out={interpolate(f, [tm.moveEnd, tm.moveEnd + 8], [1, 0], clamp)} />);
  }
  if (f >= tm.moveEnd) {
    const p = interpolate(f - tm.moveEnd, [0, 10], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
    const out = f >= CIERRE_START ? interpolate(f - CIERRE_START, [0, 10], [1, 0], clamp) : 1;
    items.push(<InfoCard key={'n' + i} beat={BEATS[i]} p={p} out={out} />);
  }
  return <>{items}</>;
};

// ---------- Despegue ----------
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const end = sec(SCENES.intro);
  const up = interpolate(f, [end - 14, end], [0, -H], {...clamp, easing: Easing.in(Easing.cubic)});
  const sub = interpolate(f, [40, 52], [0, 1], clamp);
  return (
    <AbsoluteFill style={{transform: `translateY(${up}px)`, background: C.rojo}}>
      <div style={{position: 'absolute', top: 110, width: '100%', display: 'flex', justifyContent: 'center'}}>
        <Logo src="brand/tur4all/TUR4all_logo_blanco_horizontal.svg" height={170} />
      </div>
      <div style={{position: 'absolute', top: 370, width: '100%', display: 'flex', flexDirection: 'column', gap: 20}}>
        <div style={{display: 'flex', justifyContent: 'center', gap: 64}}>
          <FlapWord word="NUESTRO" start={2} tile={118} />
          <FlapWord word="VIAJE" start={6} tile={118} />
        </div>
        <FlapWord word="2026" start={10} tile={170} />
      </div>
      <div style={{position: 'absolute', top: 836, width: '100%', textAlign: 'center', color: C.blanco, fontFamily: FONT, fontSize: 60, fontWeight: 800, opacity: sub}}>
        Un año de turismo accesible
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cómo leer la ruta ----------
const Leyenda: React.FC = () => {
  const f = useCurrentFrame();
  const dur = sec(SCENES.leyenda);
  const row = (i: number) => interpolate(f, [4 + i * 8, 14 + i * 8], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const out = interpolate(f, [dur - 8, dur], [1, 0], clamp);
  const items = [
    {kind: 'parada' as const, t: 'Parada', d: 'Destinos donde hemos trabajado'},
    {kind: 'escala' as const, t: 'Escala', d: 'Congresos, ferias y acciones de promoción'},
  ];
  return (
    <AbsoluteFill style={{opacity: out, fontFamily: FONT}}>
      {items.map((it, i) => (
        <div key={i} style={{position: 'absolute', boxSizing: 'border-box', left: M, width: 960, top: 380 + i * 224, background: C.blanco, border: `3px solid ${C.verdeOscuro}`, borderRadius: 24, padding: '30px 36px', display: 'flex', gap: 32, alignItems: 'center', opacity: row(i), transform: `translateY(${(1 - row(i)) * 30}px)`, boxShadow: '0 12px 26px rgba(0,0,0,0.14)'}}>
          <KindIcon kind={it.kind} size={96} />
          <div>
            <div style={{color: C.verdeOscuro, fontSize: 64, fontWeight: 900, lineHeight: 1}}>{it.t}</div>
            <div style={{color: C.verdeOscuro, fontSize: 38, fontWeight: 700, marginTop: 10, whiteSpace: 'nowrap'}}>{it.d}</div>
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- Compañeros de viaje ----------
// En horizontal los nombres largos parten de un cuerpo mayor: es lo que antes deja de leerse en el móvil
const base = (n: string) => (n.length <= 12 ? 38 : n.length <= 24 ? 34 : 31);
const ZONA = {top: 226, bottom: 814, w: W - 2 * 72};
// La última pantalla no lleva subtítulo: los nombres aprovechan también la franja inferior
const zonaDe = (k: number) => (k === TUMULTO.length - 1 ? {...ZONA, bottom: 1004} : ZONA);
const MAQUETAS = TUMULTO.map((pag, k) => maquetar(pag.map((it, i) => ({...it, i})), zonaDe(k), {top: 0, bottom: 0, w: ZONA.w}, 2.2, base));

const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const dur = sec(SCENES.cierre);
  const inn = interpolate(f, [0, 14], [H, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const out = interpolate(f, [dur - 14, dur], [0, -H], {...clamp, easing: Easing.in(Easing.cubic)});
  return (
    <AbsoluteFill style={{transform: `translateY(${inn + out}px)`, background: C.verdeOscuro, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 76, top: 48, color: C.blanco}}>
        <div style={{fontSize: 34, fontWeight: 800, lineHeight: 1.2}}>Nuestro viaje 2026</div>
        <div style={{fontSize: 68, fontWeight: 900, lineHeight: 1.05}}>Compañeros de viaje</div>
        <div style={{fontSize: 34, fontWeight: 800, lineHeight: 1.2, marginTop: 4}}>Gracias por acompañarnos en 2026</div>
      </div>
      {TUMULTO.map((pagina, k) => {
        const len = Math.floor((dur - 14) / TUMULTO.length);
        const p0 = k * len;
        const ultima = k === TUMULTO.length - 1;
        const p1 = ultima ? dur : p0 + len;
        if (f < p0 - 8 || f > p1 + 2) return null;
        const salida = ultima ? 1 : interpolate(f, [p1 - 8, p1], [1, 0], clamp);
        const d0 = k === 0 ? 8 : -6;
        const {e, filas} = MAQUETAS[k];
        return (
          <React.Fragment key={k}>
            {filas.map((fila, r) => (
              <div key={r} style={{position: 'absolute', left: 72, width: fila.w, top: fila.y, height: fila.h, display: 'flex', gap: GAP, opacity: salida}}>
                {fila.items.map(({name, orden, i}) => {
                  const a = p0 + d0 + orden * 1.4;
                  const p = interpolate(f, [a, a + 9], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
                  return (
                    <div key={name} style={{flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12, padding: `0 ${PAD_X}px`,
                      fontSize: base(name) * e, fontWeight: 800, lineHeight: 1.15, whiteSpace: 'nowrap',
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
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const dest = interpolate(f, [40, 54], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const logos = interpolate(f, [62, 76], [0, 1], clamp);
  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <SideFade />
      <Rotulo top={64} />
      {CIFRAS.map((c, i) => {
        const p = interpolate(f, [4 + i * 6, 34 + i * 6], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
        return (
          <div key={i} style={{position: 'absolute', left: M, top: 118 + i * 186, height: 180, display: 'flex', alignItems: 'center', gap: 34}}>
            <div style={{width: 250, fontSize: 184, fontWeight: 900, lineHeight: '180px', color: 'transparent', WebkitTextStroke: `5px ${C.rojo}`}}>{Math.round(c.n * p)}</div>
            <div style={{fontSize: 66, fontWeight: 900, color: C.verdeOscuro}}>{c.label}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', boxSizing: 'border-box', left: M, width: W - 2 * M, top: 706, background: C.blanco, borderRadius: 28, padding: '30px 36px', boxShadow: '0 16px 36px rgba(0,0,0,0.16)', borderLeft: `16px solid ${C.rojo}`, opacity: dest, transform: `translateY(${(1 - dest) * 24}px)`}}>
        <div style={{color: C.rojo, fontSize: 80, fontWeight: 900, lineHeight: 1, textAlign: 'center'}}>Próximo destino: 2027</div>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 56, marginTop: 26, opacity: logos}}>
          <Logo src="brand/tur4all/TUR4all_logo_color_vectorial.svg" height={140} />
          <div style={{width: 3, height: 110, background: C.verdeOscuro}} />
          <Logo src="brand/impulsa-igualdad/derivados/IMP_IG_1_RGB_recortado.svg" height={86} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Ruta2026H: React.FC = () => {
  const [handle] = useState(() => delayRender('Cargando Nunito'));
  useEffect(() => {
    Promise.all(['700', '800', '900'].map((w) => document.fonts.load(`${w} 40px Nunito`))).then(() => continueRender(handle));
  }, [handle]);
  const f = useCurrentFrame();
  const leyendaStart = sec(SCENES.intro);
  return (
    <AbsoluteFill style={{background: C.blanco}}>
      <MapLayer vp={VP} world={MUNDO} width={W} height={H} scale={1.3} leader={false} sinAntartida />
      {f < OUTRO_START && <SideFade />}
      {f >= leyendaStart && f < JOURNEY_START && <Header title="Así se lee la ruta" />}
      {f >= JOURNEY_START && f < OUTRO_START && <Header />}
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
      <Audio src={staticFile(`ruta2026/audio/mezcla_${VARIANTE}.wav`)} />
      <Subtitulos centrado bottom={996} ancho={1200} lienzo={{w: W, h: H}} cuerpo={56} />
      <Sequence from={0} durationInFrames={leyendaStart} name="Despegue">
        <Intro />
      </Sequence>
    </AbsoluteFill>
  );
};
