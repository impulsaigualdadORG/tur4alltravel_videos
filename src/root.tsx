import React from 'react';
import {Composition} from 'remotion';
import {Video01} from './scenes/Video01';
import {Ruta2026} from './ruta2026/Ruta2026';

export const Root: React.FC = () => (
  <>
    <Composition id="Video01" component={Video01} durationInFrames={1938} fps={60} width={1080} height={1920} />
    {/* PROPUESTA · Reel resumen «Nuestro viaje 2026» de TUR4all. 90 s a 30 fps. */}
    <Composition id="Ruta2026" component={Ruta2026} durationInFrames={2700} fps={30} width={1080} height={1920} />
  </>
);
