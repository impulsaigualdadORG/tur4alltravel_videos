// Subtítulos accesibles de la locución (solo lo que no está ya escrito en pantalla)
// - Nunito ExtraBold 46 px, blanco sobre caja negra al 85 %: contraste > 15:1 sobre cualquier fondo.
// - Máximo dos líneas, unos 32 caracteres por línea y velocidad ≤ 15 caracteres por segundo.
// - Dentro de la zona segura, en una franja libre de rótulos; sin parpadeo entre bloques seguidos.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, FONT, SAFE} from './theme';
import {SUBTITULOS} from './locucion';
import {FPS} from './theme';

export const Subtitulos: React.FC<{top: number}> = ({top}) => {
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
    <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top, display: 'flex', justifyContent: 'center', opacity: Math.min(a, b)}}>
      <div style={{maxWidth: 860, background: 'rgba(0,0,0,0.85)', color: C.blanco, fontFamily: FONT, fontWeight: 800, fontSize: 46, lineHeight: 1.25, padding: '14px 26px 16px', borderRadius: 14, textAlign: 'center', whiteSpace: 'pre-line'}}>
        {s.texto}
      </div>
    </div>
  );
};
