import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Sequence, useCurrentFrame} from 'remotion';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import {C} from './theme';
import {SCENES} from './data';
import {CIERRE_START, JOURNEY_START, OUTRO_START, sec, TOTAL_FRAMES} from './timeline';
import {MapLayer} from './MapLayer';
import {Header, Tickets} from './components';
import {Cierre, Intro, Leyenda, Outro} from './scenes';

export const Ruta2026: React.FC = () => {
  const [handle] = useState(() => delayRender('Cargando Nunito'));
  useEffect(() => {
    Promise.all(['700', '800', '900'].map((w) => document.fonts.load(`${w} 40px Nunito`))).then(() => continueRender(handle));
  }, [handle]);
  const f = useCurrentFrame();
  const leyendaStart = sec(SCENES.intro);

  return (
    <AbsoluteFill style={{background: C.blanco}}>
      <MapLayer />
      {f >= leyendaStart && f < JOURNEY_START && <Header title="Así se lee la ruta" />}
      {f >= JOURNEY_START && f < OUTRO_START && <Header />}
      <Sequence from={leyendaStart} durationInFrames={JOURNEY_START - leyendaStart} name="Cómo leer la ruta">
        <Leyenda />
      </Sequence>
      {f >= JOURNEY_START && f < CIERRE_START + 16 && <Tickets />}
      <Sequence from={0} durationInFrames={leyendaStart} name="Despegue">
        <Intro />
      </Sequence>
      <Sequence from={OUTRO_START} durationInFrames={TOTAL_FRAMES - OUTRO_START} name="Aterrizaje">
        <Outro />
      </Sequence>
      <Sequence from={CIERRE_START} durationInFrames={OUTRO_START - CIERRE_START} name="Compañeros de viaje">
        <Cierre />
      </Sequence>
    </AbsoluteFill>
  );
};
