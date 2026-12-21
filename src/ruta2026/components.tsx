import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BAND_H, C, FONT, SAFE} from './theme';
import {Beat, BEATS} from './data';
import {beatAt, TIMINGS} from './timeline';
import {TICKET_TOP} from './MapLayer';

const MESES: Record<string, string> = {
  Enero: 'ENE', Febrero: 'FEB', Marzo: 'MAR', Abril: 'ABR', Mayo: 'MAY', Junio: 'JUN', Julio: 'JUL',
  Agosto: 'AGO', Septiembre: 'SEP', Octubre: 'OCT', Noviembre: 'NOV', Diciembre: 'DIC',
};

// Icono pequeño de la tarjeta, igual que el pin del mapa
export const KindIcon: React.FC<{kind: Beat['kind']; size: number; light?: boolean}> = ({kind, size, light}) => {
  const fg = light ? C.blanco : C.verdeOscuro;
  return kind === 'parada' ? (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <circle cx={20} cy={20} r={18} fill={fg} />
      <circle cx={20} cy={20} r={14} fill={light ? C.verdeOscuro : C.blanco} />
      <circle cx={20} cy={20} r={9} fill={C.rojo} />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <rect x={8} y={8} width={24} height={24} transform="rotate(45 20 20)" fill={fg} />
      <rect x={16} y={16} width={8} height={8} transform="rotate(45 20 20)" fill={light ? C.verdeOscuro : C.blanco} />
    </svg>
  );
};

// ---------- Cabecera roja con el mes (cambia sin desaparecer) ----------
export const Header: React.FC<{label?: string; title?: string}> = ({label, title}) => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  const month = title ?? (i >= 0 ? BEATS[i].month : '');
  const prevIdx = i > 0 ? i - 1 : -1;
  const changed = !title && i > 0 && BEATS[prevIdx].month !== month;
  const t = changed ? interpolate(f - TIMINGS[i].start, [0, 12], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}) : 1;
  const prev = changed ? BEATS[prevIdx].month : '';
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: BAND_H, background: C.rojo, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 14, color: C.blanco, fontSize: 32, fontWeight: 800}}>{label ?? 'Nuestro viaje 2026'}</div>
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 52, height: 112, width: 900, overflow: 'hidden'}}>
        {changed && t < 1 && (
          <div style={{position: 'absolute', color: C.blanco, fontSize: 100, fontWeight: 900, lineHeight: '112px', transform: `translateY(${-112 * t}px)`}}>{prev}</div>
        )}
        <div style={{position: 'absolute', color: C.blanco, fontSize: 100, fontWeight: 900, lineHeight: '112px', whiteSpace: 'nowrap', transform: `translateY(${112 * (1 - t)}px)`}}>{month}</div>
      </div>
    </div>
  );
};

// ---------- Tarjeta tipo billete ----------
export const TicketCard: React.FC<{beat: Beat; opacity: number; dy: number}> = ({beat, opacity, dy}) => {
  const W = 904;
  const H = 280;
  const media = 280;
  const len = beat.title.length;
  const fs = len > 40 ? 36 : len > 26 ? 42 : len > 16 ? 50 : 60;
  const isParada = beat.kind === 'parada';
  return (
    <div style={{position: 'absolute', left: SAFE.left, top: TICKET_TOP, width: W, height: H, opacity, transform: `translateY(${dy}px)`, fontFamily: FONT}}>
      <div style={{position: 'absolute', inset: 0, background: C.blanco, borderRadius: 26, border: `3px solid ${C.verdeOscuro}`, overflow: 'hidden', display: 'flex', boxShadow: '0 14px 26px rgba(0,0,0,0.16)'}}>
        <div style={{width: media, height: '100%', position: 'relative', flexShrink: 0, background: isParada ? C.rojo : C.verdeOscuro}}>
          {beat.photo ? (
            <>
              <Img src={staticFile(`ruta2026/fotos/${beat.photo}`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              {beat.ai && (
                <div style={{position: 'absolute', left: 10, right: 10, bottom: 10, background: 'rgba(0,0,0,0.72)', color: C.blanco, fontWeight: 800, fontSize: 20, padding: '6px 10px', borderRadius: 8, textAlign: 'center'}}>Imagen generada con IA</div>
              )}
            </>
          ) : (
            <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
              <KindIcon kind={beat.kind} size={96} light />
              <div style={{color: C.blanco, fontSize: 32, fontWeight: 900, letterSpacing: 2}}>{isParada ? 'PARADA' : 'ESCALA'}</div>
            </div>
          )}
        </div>
        <div style={{width: 0, borderLeft: `3px dashed ${C.verdeOscuro}`, margin: '18px 0'}} />
        <div style={{flex: 1, padding: '20px 140px 20px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, color: C.verdeOscuro, fontSize: 26, fontWeight: 900, letterSpacing: 1.5}}>
            <KindIcon kind={beat.kind} size={30} />
            <span>{isParada ? 'PARADA' : 'ESCALA'}</span>
          </div>
          <div style={{color: C.verdeOscuro, fontSize: fs, fontWeight: 900, lineHeight: 1.08, marginTop: 8}}>{beat.title}</div>
          {beat.sub && <div style={{color: C.verdeOscuro, fontSize: 30, fontWeight: 700, marginTop: 8}}>{beat.sub}</div>}
          <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: 120, borderLeft: `3px dashed ${C.verdeOscuro}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 34}}>
            <div style={{color: C.rojo, fontSize: 36, fontWeight: 900}}>{MESES[beat.month]}</div>
            <div style={{color: C.verdeOscuro, fontSize: 24, fontWeight: 800}}>2026</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Tickets: React.FC = () => {
  const f = useCurrentFrame();
  const i = beatAt(f);
  if (i < 0) return null;
  const tm = TIMINGS[i];
  const items: React.ReactNode[] = [];
  // Durante el movimiento se mantiene la tarjeta anterior: sin huecos ni parpadeos
  if (f < tm.moveEnd + 8 && i > 0) {
    const out = interpolate(f, [tm.moveEnd, tm.moveEnd + 8], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    items.push(<TicketCard key={'o' + (i - 1)} beat={BEATS[i - 1]} opacity={out} dy={(1 - out) * -20} />);
  }
  if (f >= tm.moveEnd) {
    const inn = interpolate(f, [tm.moveEnd, tm.moveEnd + 8], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
    items.push(<TicketCard key={'n' + i} beat={BEATS[i]} opacity={inn} dy={(1 - inn) * 30} />);
  }
  return <>{items}</>;
};

export const Logo: React.FC<{src: string; height: number; style?: React.CSSProperties}> = ({src, height, style}) => (
  <Img src={staticFile(src)} style={{height, ...style}} />
);
