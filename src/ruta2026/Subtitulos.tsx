// Subtítulos accesibles de la locución (solo lo que no está ya escrito en pantalla)
// - Nunito ExtraBold 44 px, blanco sobre caja negra al 85 %: contraste > 15:1 sobre cualquier fondo.
// - Máximo dos líneas, unos 32 caracteres por línea y velocidad ≤ 15 caracteres por segundo.
// - Abajo, en la última franja de la zona segura (termina en y 1250 y no pasa de x 850, donde están los botones
//   de Instagram); sin parpadeo entre bloques seguidos.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, FONT, SAFE} from './theme';
import {SUBTITULOS} from './locucion';
import {FPS} from './theme';

export const SUB_BOTTOM = 1250;
export const SUB_RIGHT = 850;

// Por defecto (versión 4): abajo de la zona segura de anuncios de Meta, a la izquierda de los botones.
// Versión 5 (petición de Comunicación, 23/12/2026): centrados en la pantalla y más abajo (terminan en y 1400),
// dentro de la zona segura de contenido promocionable (420 px libres abajo) y lejos de la columna de botones.
type Props = {centrado?: boolean; bottom?: number; ancho?: number; lienzo?: {w: number; h: number}; cuerpo?: number};

export const Subtitulos: React.FC<Props> = ({centrado = false, bottom = SUB_BOTTOM, ancho = 720, lienzo = {w: 1080, h: 1920}, cuerpo = 44}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = SUBTITULOS.findIndex((s) => t >= s.start && t < s.end);
  if (k < 0) return null;
  const s = SUBTITULOS[k];
  const joinedBefore = k > 0 && Math.abs(SUBTITULOS[k - 1].end - s.start) < 0.05;
  const joinedAfter = k < SUBTITULOS.length - 1 && Math.abs(SUBTITULOS[k + 1].start - s.end) < 0.05;
  const a = joinedBefore ? 1 : interpolate(t - s.start, [0, 0.13], [0, 1], {extrapolateRight: 'clamp'});
  const b = joinedAfter ? 1 : interpolate(s.end - t, [0, 0.13], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: centrado ? (lienzo.w - ancho) / 2 : SAFE.left, width: centrado ? ancho : SUB_RIGHT - SAFE.left, bottom: lienzo.h - bottom, display: 'flex', justifyContent: 'center', opacity: Math.min(a, b)}}>
      <div style={{maxWidth: centrado ? ancho : SUB_RIGHT - SAFE.left, background: 'rgba(0,0,0,0.85)', color: C.blanco, fontFamily: FONT, fontWeight: 800, fontSize: cuerpo, lineHeight: 1.22, padding: '12px 24px 14px', borderRadius: 14, textAlign: 'center', whiteSpace: 'pre-line'}}>
        {s.texto}
      </div>
    </div>
  );
};
