import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, SAFE} from './theme';
import {Card, Stamp} from './data';

// Rótulo de mes, arriba dentro de la zona segura
export const MonthHeader: React.FC<{month: string; durationInFrames: number}> = ({month, durationInFrames}) => {
  const f = useCurrentFrame();
  const inn = interpolate(f, [0, 10], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const out = interpolate(f, [durationInFrames - 8, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 10, opacity: inn * out, transform: `translateX(${(1 - inn) * -60}px)`, fontFamily: FONT}}>
      <div style={{color: C.blanco, fontSize: 30, fontWeight: 800, letterSpacing: 1, opacity: 0.9}}>Nuestro viaje 2026</div>
      <div style={{color: C.blanco, fontSize: 92, fontWeight: 900, lineHeight: 1}}>{month}</div>
    </div>
  );
};

// Ciudad en la que «aterrizamos»: cambia a la vez que aparece cada pin
export const NameTicker: React.FC<{names: {name: string; frame: number}[]; endFrame: number}> = ({names, endFrame}) => {
  const f = useCurrentFrame();
  const current = [...names].reverse().find((n) => f >= n.frame);
  if (!current) return null;
  const age = f - current.frame;
  const flip = interpolate(age, [0, 5], [90, 0], {extrapolateRight: 'clamp'});
  const out = interpolate(f, [endFrame - 8, endFrame], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: SAFE.left, top: 470, opacity: out, fontFamily: FONT, display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{background: C.verdeOscuro, color: C.blanco, padding: '10px 22px', borderRadius: 14, fontSize: 28, fontWeight: 800}}>Parada</div>
      <div style={{background: C.blanco, color: C.verdeOscuro, padding: '6px 22px', borderRadius: 14, fontSize: 46, fontWeight: 900, transform: `perspective(600px) rotateX(${flip}deg)`}}>
        {current.name}
      </div>
    </div>
  );
};

// Foto de parada con marco blanco y pie
export const PhotoCard: React.FC<{card: Card; from: number; to: number; x: number; y: number; w: number; h: number; rot: number}> = ({card, from, to, x, y, w, h, rot}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < from || f > to) return null;
  const s = spring({frame: f - from, fps, config: {damping: 14, stiffness: 120}});
  const out = interpolate(f, [to - 8, to], [1, 0], {extrapolateLeft: 'clamp'});
  const caption = card.title.length > 14 ? 140 : 118;
  const ken = interpolate(f, [from, to], [1.04, 1.12]);
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: w, height: h, background: C.blanco, borderRadius: 18, padding: 14,
        boxShadow: '0 24px 60px rgba(0,0,0,0.28)', opacity: out, fontFamily: FONT,
        transform: `translateY(${(1 - s) * 70}px) rotate(${rot * s}deg) scale(${0.9 + 0.1 * s})`,
      }}
    >
      <div style={{width: '100%', height: h - 28 - caption, overflow: 'hidden', borderRadius: 10, background: C.verdeOscuro, position: 'relative'}}>
        {card.photo ? (
          <Img src={staticFile(`ruta2026/fotos/${card.photo}`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${ken})`}} />
        ) : (
          <AbsoluteFill style={{background: `repeating-linear-gradient(45deg, ${C.verdeOscuro} 0 24px, #0b7a6d 24px 48px)`, alignItems: 'center', justifyContent: 'center'}}>
            <div style={{color: C.blanco, fontSize: 34, fontWeight: 900}}>Foto pendiente</div>
          </AbsoluteFill>
        )}
        {card.ai && (
          <div style={{position: 'absolute', right: 12, bottom: 12, background: 'rgba(0,0,0,0.6)', color: C.blanco, fontWeight: 800, fontSize: 20, padding: '4px 12px', borderRadius: 8}}>Imagen generada con IA</div>
        )}
        {card.tag && (
          <div style={{position: 'absolute', left: 14, top: 14, background: C.cian, color: C.verdeOscuro, fontWeight: 900, fontSize: 24, padding: '4px 14px', borderRadius: 10}}>{card.tag}</div>
        )}
      </div>
      <div style={{height: caption, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 8}}>
        <div style={{color: C.verdeOscuro, fontSize: card.title.length > 14 ? 38 : 46, fontWeight: 900, lineHeight: 1.05}}>{card.title}</div>
        {card.sub && <div style={{color: C.verdeOscuro, fontSize: 28, fontWeight: 700, marginTop: 4}}>{card.sub}</div>}
      </div>
    </div>
  );
};

// Sello de pasaporte para las escalas
const STAMP_COLORS = [C.cian, C.verde, C.verdeOscuro];
export const StampCard: React.FC<{stamp: Stamp; from: number; to: number; x: number; y: number; w: number; idx: number}> = ({stamp, from, to, x, y, w, idx}) => {
  const f = useCurrentFrame();
  if (f < from || f > to) return null;
  const age = f - from;
  const sc = interpolate(age, [0, 5, 9], [1.9, 0.95, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  const op = interpolate(age, [0, 3], [0, 1], {extrapolateRight: 'clamp'}) * interpolate(f, [to - 8, to], [1, 0], {extrapolateLeft: 'clamp'});
  const rot = [-7, 5, -4, 6][idx % 4];
  const col = stamp.featured ? C.rojo : STAMP_COLORS[idx % 3];
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: w, opacity: op, transform: `rotate(${rot}deg) scale(${sc})`,
        background: C.blanco, borderRadius: 22, border: `7px solid ${col}`, outline: `3px solid ${col}`, outlineOffset: -18,
        padding: '18px 24px', fontFamily: FONT, boxShadow: '0 14px 30px rgba(0,0,0,0.22)',
      }}
    >
      <div style={{color: C.verdeOscuro, fontSize: 21, fontWeight: 800, letterSpacing: 1.5}}>ESCALA · {stamp.month.toUpperCase()}</div>
      <div style={{color: C.verdeOscuro, fontSize: stamp.title.length > 18 ? 32 : 38, fontWeight: 900, lineHeight: 1.05, marginTop: 6}}>{stamp.title}</div>
      <div style={{color: C.verdeOscuro, fontSize: 27, fontWeight: 700, marginTop: 6}}>{stamp.place}</div>
    </div>
  );
};

export const Logo: React.FC<{src: string; height: number; style?: React.CSSProperties}> = ({src, height, style}) => (
  <Img src={staticFile(src)} style={{height, ...style}} />
);
