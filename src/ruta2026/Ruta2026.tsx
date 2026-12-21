import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, interpolate, Sequence, useCurrentFrame} from 'remotion';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import {C, FPS} from './theme';
import {TIMING} from './data';
import {Globe} from './Globe';
import {Cierre, Intro, Journey, Leyenda, Outro} from './scenes';

const sec = (s: number) => Math.round(s * FPS);

export const Ruta2026: React.FC = () => {
  const [handle] = useState(() => delayRender('Cargando Nunito'));
  useEffect(() => {
    Promise.all(['700', '800', '900'].map((w) => document.fonts.load(`${w} 40px Nunito`))).then(() => continueRender(handle));
  }, [handle]);

  const f = useCurrentFrame();
  const globeOpacity =
    f < sec(TIMING.cierre[0]) ? 1 : f < sec(TIMING.outro[0]) ? 0 : interpolate(f, [sec(TIMING.outro[0]), sec(TIMING.outro[0]) + 12], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: C.rojo}}>
      <Globe opacity={globeOpacity} showPins={f >= sec(TIMING.leyenda[1]) - 2} />
      <Sequence from={sec(TIMING.intro[0])} durationInFrames={sec(TIMING.intro[1] - TIMING.intro[0])} name="Despegue">
        <Intro dur={sec(TIMING.intro[1] - TIMING.intro[0])} />
      </Sequence>
      <Sequence from={sec(TIMING.leyenda[0])} durationInFrames={sec(TIMING.leyenda[1] - TIMING.leyenda[0])} name="Cómo leer la ruta">
        <Leyenda dur={sec(TIMING.leyenda[1] - TIMING.leyenda[0])} />
      </Sequence>
      <Journey />
      <Sequence from={sec(TIMING.cierre[0])} durationInFrames={sec(TIMING.cierre[1] - TIMING.cierre[0])} name="Compañeros de viaje">
        <Cierre dur={sec(TIMING.cierre[1] - TIMING.cierre[0])} />
      </Sequence>
      <Sequence from={sec(TIMING.outro[0])} durationInFrames={sec(TIMING.outro[1] - TIMING.outro[0])} name="Aterrizaje">
        <Outro dur={sec(TIMING.outro[1] - TIMING.outro[0])} />
      </Sequence>
    </AbsoluteFill>
  );
};
