import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {C, FONT, FPS, SAFE} from './theme';
import {CIFRAS, COMPANEROS, Segment, SEGMENTS} from './data';
import {flyFrames} from './camera';
import {Logo, MonthHeader, NameTicker, PhotoCard, StampCard} from './components';

const fadeIO = (f: number, dur: number, a = 8) =>
  interpolate(f, [0, a, dur - a, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------- 0:00–0:03 · Despegue ----------
const FlapWord: React.FC<{word: string; start: number; tile: number}> = ({word, start, tile}) => {
  const f = useCurrentFrame();
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return (
    <div style={{display: 'flex', gap: 8, justifyContent: 'center'}}>
      {word.split('').map((ch, i) => {
        const settle = start + 6 + i * 3;
        const shown = f >= settle ? ch : chars[(f * 7 + i * 13) % chars.length];
        const flip = f < settle ? (f % 3) * 25 : interpolate(f - settle, [0, 4], [40, 0], {extrapolateRight: 'clamp'});
        return (
          <div key={i} style={{width: tile, height: tile * 1.32, background: C.verdeOscuro, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.blanco, fontSize: tile * 0.92, fontWeight: 900, fontFamily: FONT, transform: `perspective(500px) rotateX(${flip}deg)`, boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.35)', opacity: f < start ? 0 : 1}}>
            {shown}
          </div>
        );
      })}
    </div>
  );
};

export const Intro: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [dur - 8, dur], [1, 0], {extrapolateLeft: 'clamp'});
  const sub = interpolate(f, [52, 64], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity: op}}>
      <div style={{position: 'absolute', top: SAFE.top + 20, width: '100%', display: 'flex', justifyContent: 'center'}}>
        <Logo src="brand/tur4all/TUR4all_logo_blanco_horizontal.svg" height={150} />
      </div>
      <div style={{position: 'absolute', top: 620, width: '100%', display: 'flex', flexDirection: 'column', gap: 14}}>
        <FlapWord word="NUESTRO" start={4} tile={104} />
        <FlapWord word="VIAJE" start={10} tile={104} />
        <FlapWord word="2026" start={16} tile={150} />
      </div>
      <div style={{position: 'absolute', top: 1130, width: '100%', textAlign: 'center', color: C.blanco, fontFamily: FONT, fontSize: 44, fontWeight: 800, opacity: sub, transform: `translateY(${(1 - sub) * 20}px)`}}>
        Un año de turismo accesible
      </div>
    </AbsoluteFill>
  );
};

// ---------- 0:03–0:06 · Cómo leer la ruta ----------
export const Leyenda: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const row = (i: number) => interpolate(f, [6 + i * 10, 18 + i * 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const items = [
    {icon: <div style={{width: 46, height: 46, borderRadius: 23, background: C.verdeOscuro, border: `7px solid ${C.blanco}`}} />, t: 'Parada', d: 'Destinos donde hemos trabajado'},
    {icon: <div style={{width: 44, height: 44, background: C.cian, border: `6px solid ${C.blanco}`, transform: 'rotate(45deg)'}} />, t: 'Escala', d: 'Congresos, ferias y acciones de promoción'},
  ];
  return (
    <AbsoluteFill style={{opacity: fadeIO(f, dur)}}>
      <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 20, color: C.blanco, fontFamily: FONT, fontSize: 64, fontWeight: 900, lineHeight: 1.05}}>
        Así se lee
        <br />
        nuestra ruta
      </div>
      {items.map((it, i) => (
        <div key={i} style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 760 + i * 200, background: C.blanco, borderRadius: 22, padding: '26px 30px', display: 'flex', gap: 30, alignItems: 'center', fontFamily: FONT, opacity: row(i), transform: `translateX(${(1 - row(i)) * 120}px)`, boxShadow: '0 16px 40px rgba(0,0,0,0.25)'}}>
          <div style={{width: 70, display: 'flex', justifyContent: 'center'}}>{it.icon}</div>
          <div>
            <div style={{color: C.rojo, fontSize: 52, fontWeight: 900, lineHeight: 1}}>{it.t}</div>
            <div style={{color: C.verdeOscuro, fontSize: 32, fontWeight: 800, marginTop: 6}}>{it.d}</div>
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- Tramos del viaje ----------
export const SegmentOverlay: React.FC<{seg: Segment; index: number}> = ({seg, index}) => {
  const dur = Math.round((seg.end - seg.start) * FPS);
  const fly = flyFrames(index);
  const nP = seg.paradas.length;
  const avail = dur * 0.62 - fly;
  const step = nP ? Math.min(0.6 * FPS, avail / nP) : 0;
  const names = seg.paradas.map((p, j) => ({name: p.name, frame: Math.round(fly + j * step)}));

  const cardStart = Math.max(fly + 6, Math.round(dur * 0.32));
  const nC = seg.cards.length;
  const slot = nC ? (dur - cardStart) / nC : 0;
  const hasCards = nC > 0;

  const nS = seg.stamps.length;
  const stampStart = hasCards ? cardStart + 10 : fly + 4;
  const sStep = nS ? Math.min(1.6 * FPS, (dur - stampStart - 16) / nS) : 0;
  const stampFrames = seg.stamps.map((_, k) => Math.round(stampStart + k * sStep));
  const slotsY = [770, 965];
  const sx = hasCards ? 585 : 300;
  const sw = hasCards ? 335 : 480;

  return (
    <AbsoluteFill>
      <MonthHeader month={seg.month} durationInFrames={dur} />
      {nP > 0 && <NameTicker names={names} endFrame={dur} />}
      {seg.cards.map((c, k) => (
        <PhotoCard key={k} card={c} from={Math.round(cardStart + k * slot)} to={Math.round(cardStart + (k + 1) * slot + (k < nC - 1 ? 4 : 0))} x={hasCards && nS ? 100 : 320} y={760} w={450} h={480} rot={k % 2 ? 3 : -3} />
      ))}
      {seg.stamps.map((st, k) => {
        const from = stampFrames[k];
        const next = stampFrames[k + 2];
        const to = next !== undefined ? next + 2 : dur;
        return <StampCard key={k} stamp={st} from={from} to={to} x={sx} y={slotsY[k % 2]} w={sw} idx={k + index} />;
      })}
    </AbsoluteFill>
  );
};

// Velo rojo superior para que los rótulos de mes no queden sobre tierra blanca
const TopVeil: React.FC = () => {
  const f = useCurrentFrame();
  const a = sec0(f);
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.rojo} 0px, ${C.rojo} 400px, rgba(255,0,0,0) 580px)`, opacity: a}} />;
};
const sec0 = (f: number) => {
  const s = SEGMENTS[0].start * FPS;
  const e = SEGMENTS[SEGMENTS.length - 1].end * FPS;
  return interpolate(f, [s - 6, s, e - 6, e], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
};

export const Journey: React.FC = () => (
  <>
    <TopVeil />
    {SEGMENTS.map((s, i) => (
      <Sequence key={s.id} from={Math.round(s.start * FPS)} durationInFrames={Math.round((s.end - s.start) * FPS)} name={`Tramo ${s.month}`}>
        <SegmentOverlay seg={s} index={i} />
      </Sequence>
    ))}
  </>
);

// ---------- 1:15–1:23 · Compañeros de viaje ----------
export const Cierre: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const wipe = interpolate(f, [0, 12], [1920, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const out = interpolate(f, [dur - 10, dur], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <AbsoluteFill style={{transform: `translateY(${wipe}px)`, background: C.verdeOscuro, fontFamily: FONT}}>
      <div style={{opacity: out}}>
        <div style={{position: 'absolute', left: SAFE.left, top: SAFE.top + 10, color: C.blanco}}>
          <div style={{fontSize: 30, fontWeight: 800, opacity: 0.9}}>Nuestro viaje 2026</div>
          <div style={{fontSize: 76, fontWeight: 900, lineHeight: 1.05}}>Compañeros de viaje</div>
          <div style={{fontSize: 34, fontWeight: 700, marginTop: 10, color: C.lima}}>Gracias por acompañarnos en 2026</div>
        </div>
        {COMPANEROS.map((name, i) => {
          const a = 18 + i * 9;
          const p = interpolate(f, [a, a + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div key={i} style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: 540 + i * 86, height: 74, background: 'rgba(0,0,0,0.24)', borderRadius: 12, display: 'flex', alignItems: 'center', padding: '0 24px', color: C.blanco, fontSize: name.length > 40 ? 28 : 34, fontWeight: 800, opacity: p, transform: `perspective(700px) rotateX(${(1 - p) * 80}deg)`, borderLeft: `8px solid ${[C.cian, C.lima, C.verde][i % 3]}`}}>
              {name}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 1:23–1:30 · Aterrizaje ----------
export const Outro: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const inn = interpolate(f, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const dest = interpolate(f, [70, 84], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const logos = interpolate(f, [100, 114], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{fontFamily: FONT, opacity: inn}}>
      <div style={{position: 'absolute', left: SAFE.left, width: SAFE.right - SAFE.left, top: SAFE.top + 10, display: 'flex', justifyContent: 'space-between'}}>
        {CIFRAS.map((c, i) => {
          const p = interpolate(f, [8 + i * 8, 40 + i * 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
          return (
            <div key={i} style={{textAlign: 'center', width: 280, color: C.blanco, opacity: Math.min(1, p * 3)}}>
              <div style={{fontSize: 130, fontWeight: 900, lineHeight: 1}}>{Math.round(c.n * p)}</div>
              <div style={{fontSize: 38, fontWeight: 800}}>{c.label}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 1000, width: '100%', textAlign: 'center', color: C.blanco, opacity: dest, transform: `translateY(${(1 - dest) * 30}px)`}}>
        <div style={{fontSize: 62, fontWeight: 900}}>Próximo destino: 2027</div>
      </div>
      <div style={{position: 'absolute', top: 1090, left: 240, width: 600, height: 86, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50, opacity: logos}}>
        <Logo src="brand/tur4all/TUR4all_logo_blanco_horizontal.svg" height={92} />
        <div style={{width: 3, height: 70, background: C.blanco, opacity: 0.7}} />
        <Logo src="brand/impulsa-igualdad/derivados/IMP_IG_1_RB_sin_fondo.svg" height={58} />
      </div>
    </AbsoluteFill>
  );
};
