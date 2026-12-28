// Portadas de «Nuestro viaje 2026» (28/12/2026): vertical 1080 × 1920 (Instagram) y horizontal 1920 × 1080
// (LinkedIn y YouTube). Se exportan como imagen en el fotograma 59, con las fichas ya asentadas.
// Vertical: todo lo importante queda en la franja central 3:4 (y 240–1680), que es lo que se ve en la cuadrícula.
// Horizontal: esquina inferior derecha libre para el contador de duración.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Img, staticFile} from 'remotion';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import {C, FONT} from './theme';
import {FlapWord} from './scenes';
import {Logo} from './components';

type Foto = {src: string; w: number; h: number; fx: number; fy: number; lado: number}; // lado: px de la foto que entran en el círculo
const PERU: Foto = {src: 'peru_visita_3.jpg', w: 1600, h: 1200, fx: 590, fy: 690, lado: 1000};
const CALI: Foto = {src: 'cali_2.jpg', w: 1200, h: 1600, fx: 640, fy: 930, lado: 800};
const LANZAROTE: Foto = {src: 'lanzarote_2.jpg', w: 1600, h: 1200, fx: 930, fy: 650, lado: 780};

const Circulo: React.FC<{f: Foto; x: number; y: number; r: number}> = ({f, x, y, r}) => {
  const b = Math.max(8, r * 0.045);
  const k = (2 * (r - b)) / f.lado;
  return (
    <div style={{position: 'absolute', boxSizing: 'border-box', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', overflow: 'hidden', border: `${b}px solid ${C.blanco}`, boxShadow: '0 16px 40px rgba(0,0,0,0.28)'}}>
      <Img src={staticFile(`ruta2026/fotos/${f.src}`)} style={{position: 'absolute', maxWidth: 'none', width: f.w * k, height: f.h * k, left: r - b - f.fx * k, top: r - b - f.fy * k}} />
    </div>
  );
};

const PLANE = 'M0,-22 L5,-8 L22,2 L22,7 L5,2 L4,15 L10,20 L10,24 L0,21 L-10,24 L-10,20 L-4,15 L-5,2 L-22,7 L-22,2 L-5,-8 Z';
const Ruta: React.FC<{w: number; h: number; d: string; plane: [number, number, number]; s: number}> = ({w, h, d, plane, s}) => (
  <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
    <path d={d} fill="none" stroke={C.blanco} strokeWidth={7} strokeDasharray="2 20" strokeLinecap="round" />
    <path d={PLANE} fill={C.blanco} transform={`translate(${plane[0]} ${plane[1]}) rotate(${plane[2]}) scale(${s})`} />
  </svg>
);

export const Portada: React.FC<{formato: 'v' | 'h'}> = ({formato}) => {
  const [handle] = useState(() => delayRender('Cargando Nunito'));
  useEffect(() => {
    Promise.all(['800', '900'].map((w) => document.fonts.load(`${w} 40px Nunito`))).then(() => continueRender(handle));
  }, [handle]);
  const logo = 'brand/tur4all/TUR4all_logo_blanco_horizontal.svg';
  if (formato === 'h') {
    return (
      <AbsoluteFill style={{background: C.rojo, fontFamily: FONT}}>
        <Ruta w={1920} h={1080} s={2.6} plane={[1812, 118, 38]} d="M1130,850 C1180,1040 1420,1060 1560,880 S1900,420 1796,140" />
        <div style={{position: 'absolute', left: 96, top: 76}}><Logo src={logo} height={150} /></div>
        <div style={{position: 'absolute', left: 96, top: 268, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18}}>
          <FlapWord word="NUESTRO" start={0} tile={122} />
          <FlapWord word="VIAJE" start={0} tile={122} />
          <FlapWord word="2026" start={0} tile={176} />
        </div>
        <div style={{position: 'absolute', left: 96, top: 900, color: C.blanco, fontSize: 62, fontWeight: 900, whiteSpace: 'nowrap'}}>Un año de turismo accesible</div>
        <Circulo f={PERU} x={1440} y={420} r={340} />
        <Circulo f={CALI} x={1150} y={820} r={176} />
        <Circulo f={LANZAROTE} x={1570} y={868} r={176} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: C.rojo, fontFamily: FONT}}>
      <Ruta w={1080} h={1920} s={2.8} plane={[930, 170, 50]} d="M170,1330 C190,1700 460,1800 640,1700 S1040,1560 1010,1180 S1090,420 916,196" />
      <div style={{position: 'absolute', top: 300, width: '100%', display: 'flex', justifyContent: 'center'}}><Logo src={logo} height={170} /></div>
      <div style={{position: 'absolute', top: 510, width: '100%', display: 'flex', flexDirection: 'column', gap: 18}}>
        <FlapWord word="NUESTRO" start={0} tile={112} />
        <FlapWord word="VIAJE" start={0} tile={112} />
        <FlapWord word="2026" start={0} tile={158} />
      </div>
      <div style={{position: 'absolute', top: 1062, width: '100%', textAlign: 'center', color: C.blanco, fontSize: 56, fontWeight: 900}}>Un año de turismo accesible</div>
      <Circulo f={PERU} x={540} y={1396} r={244} />
      <Circulo f={CALI} x={186} y={1312} r={140} />
      <Circulo f={LANZAROTE} x={894} y={1312} r={140} />
    </AbsoluteFill>
  );
};
