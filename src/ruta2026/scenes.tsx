import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {BAND_H, C, FONT, SAFE} from './theme';
import {CIFRAS, COMPANEROS_PAGINAS, SCENES} from './data';
import {sec} from './timeline';
import {KindIcon, Logo} from './components';

// ---------- Despegue: pantalla roja que se recoge en la cabecera ----------
const FlapWord: React.FC<{word: string; start: number; tile: number}> = ({word, start, tile}) => {
  const f = useCurrentFrame();
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return (
    <div style={{display: 'flex', gap: 8, justifyContent: 'center'}}>
      {word.split('').map((ch, i) => {
        const settle = start + 6 + i * 3;
        // Cambio de letra cada 2 fotogramas como máximo: evita destellos
        const shown = f >= settle ? ch : chars[(Math.floor(f / 2) * 7 + i * 13) % chars.length];
        return (
          <div key={i} style={{width: tile, height: tile * 1.3, background: C.verdeOscuro, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.blanco, fontSize: tile * 0.9, fontWeight: 900, fontFamily: FONT, boxShadow: 'inset 0 -4px 0 rgba(0,0,0,0.3)', opacity: f < start ? 0 : 1}}>
            {shown}
          </div>
        );
      })}
    </div>
  );
};

// exit 'band': el rojo se recoge en la cabecera (v03); 'up': la pantalla entera sube y deja ver el diseño (v4 y v5)
export const Intro: React.FC<{exit?: 'band' | 'up'}> = ({exit = 'band'}) => {
  const f = useCurrentFrame();
  const end = sec(SCENES.intro);
  const h = exit === 'band' ? interpolate(f, [end - 14, end], [1920, BAND_H], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}) : 1920;
  const content = exit === 'band' ? interpolate(f, [end - 16, end - 8], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const up = exit === 'up' ? interpolate(f, [end - 14, end], [0, -1920], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)}) : 0;
  const sub = interpolate(f, [40, 52], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{transform: `translateY(${up}px)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: h, background: C.rojo}} />
      <div style={{opacity: content}}>
        <div style={{position: 'absolute', top: SAFE.top + 20, width: '100%', display: 'flex', justifyContent: 'center'}}>
          <Logo src="brand/tur4all/TUR4all_logo_blanco_horizontal.svg" height={150} />
        </div>
        <div style={{position: 'absolute', top: 640, width: '100%', display: 'flex', flexDirection: 'column', gap: 14}}>
          <FlapWord word="NUESTRO" start={2} tile={104} />
          <FlapWord word="VIAJE" start={6} tile={104} />
          <FlapWord word="2026" start={10} tile={150} />
        </div>
        <div style={{position: 'absolute', top: 1150, width: '100%', textAlign: 'center', color: C.blanco, fontFamily: FONT, fontSize: 46, fontWeight: 800, opacity: sub}}>
          Un año de turismo accesible
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cómo leer la ruta ----------
export const Leyenda: React.FC = () => {
  const f = useCurrentFrame();
  const dur = sec(SCENES.leyenda);
  const row = (i: number) => interpolate(f, [4 + i * 8, 14 + i * 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const out = interpolate(f, [dur - 8, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const items = [
    {kind: 'parada' as const, t: 'Parada', d: 'Destinos donde hemos trabajado'},
    {kind: 'escala' as const, t: 'Escala', d: 'Congresos, ferias y acciones de promoción'},
  ];
  return (
    <AbsoluteFill style={{opacity: out, fontFamily: FONT}}>
      {items.map((it, i) => (
        <div key={i} style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 620 + i * 210, background: C.blanco, border: `3px solid ${C.verdeOscuro}`, borderRadius: 24, padding: '26px 30px', display: 'flex', gap: 28, alignItems: 'center', opacity: row(i), transform: `translateY(${(1 - row(i)) * 30}px)`, boxShadow: '0 12px 26px rgba(0,0,0,0.14)'}}>
          <KindIcon kind={it.kind} size={84} />
          <div>
            <div style={{color: C.verdeOscuro, fontSize: 54, fontWeight: 900, lineHeight: 1}}>{it.t}</div>
            <div style={{color: C.verdeOscuro, fontSize: 32, fontWeight: 700, marginTop: 8}}>{it.d}</div>
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- Compañeros de viaje ----------
export const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const dur = sec(SCENES.cierre);
  const inn = interpolate(f, [0, 14], [1920, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const out = interpolate(f, [dur - 14, dur], [0, -1920], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  return (
    <AbsoluteFill style={{transform: `translateY(${inn + out}px)`, background: C.verdeOscuro, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 10, color: C.blanco}}>
        <div style={{fontSize: 32, fontWeight: 800}}>Nuestro viaje 2026</div>
        <div style={{fontSize: 78, fontWeight: 900, lineHeight: 1.05}}>Compañeros de viaje</div>
        <div style={{fontSize: 36, fontWeight: 800, marginTop: 10}}>Gracias por acompañarnos en 2026</div>
      </div>
      {COMPANEROS_PAGINAS.map((pagina, k) => {
        // Cada página ~4 s; entra con las filas escalonadas y sale con un fundido corto
        const len = Math.floor((dur - 14) / COMPANEROS_PAGINAS.length);
        const p0 = k * len;
        const p1 = k === COMPANEROS_PAGINAS.length - 1 ? dur : p0 + len;
        if (f < p0 - 8 || f > p1 + 2) return null;
        const salida = k === COMPANEROS_PAGINAS.length - 1 ? 1 : interpolate(f, [p1 - 8, p1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        let y = 520;
        let n = 0;
        return (
          <div key={k} style={{position: 'absolute', inset: 0, opacity: salida}}>
            {pagina.map((g, gi) => {
              const items: React.ReactNode[] = [];
              if (gi > 0) y += 22;
              const d0 = k === 0 ? 8 : -6; // la primera página espera a que entre el panel; las demás entran mientras sale la anterior
              const ga = interpolate(f, [p0 + d0, p0 + d0 + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              items.push(<div key={'g' + gi} style={{position: 'absolute', left: SAFE.left, top: y, color: C.lima, fontSize: 30, fontWeight: 900, opacity: ga}}>{g.grupo}</div>);
              y += 50;
              g.nombres.forEach((name, ni) => {
                const a = p0 + (k === 0 ? 10 : -4) + n * 3;
                n++;
                const p = interpolate(f, [a, a + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
                items.push(
                  <div key={gi + '-' + ni} style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: y, height: 60, background: C.blanco, borderRadius: 12, display: 'flex', alignItems: 'center', padding: '0 24px', color: C.verdeOscuro, fontSize: name.length > 44 ? 26 : 30, fontWeight: 800, opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>
                    {name}
                  </div>,
                );
                y += 68;
              });
              return items;
            })}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Aterrizaje ----------
export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const dest = interpolate(f, [40, 54], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const logos = interpolate(f, [62, 76], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: BAND_H, background: C.rojo}}>
        <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 14, color: C.blanco, fontSize: 32, fontWeight: 800}}>Nuestro viaje 2026</div>
        <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: SAFE.top + 52, display: 'flex', justifyContent: 'space-between'}}>
          {CIFRAS.map((c, i) => {
            const p = interpolate(f, [4 + i * 6, 34 + i * 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
            return (
              <div key={i} style={{width: 280, color: C.blanco}}>
                <span style={{fontSize: 96, fontWeight: 900, lineHeight: 1}}>{Math.round(c.n * p)}</span>
                <span style={{fontSize: 36, fontWeight: 800, marginLeft: 12}}>{c.label}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 960, width: 1080, height: 960, background: C.rojo}}>
        <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', color: C.blanco, fontSize: 66, fontWeight: 900, opacity: dest, transform: `translateY(${(1 - dest) * 24}px)`}}>
          Próximo destino: 2027
        </div>
        <div style={{position: 'absolute', top: 175, left: 240, width: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 48, opacity: logos}}>
          <Logo src="brand/tur4all/TUR4all_logo_blanco_horizontal.svg" height={96} />
          <div style={{width: 3, height: 76, background: C.blanco}} />
          <Logo src="brand/impulsa-igualdad/derivados/IMP_IG_1_RB_sin_fondo.svg" height={62} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
