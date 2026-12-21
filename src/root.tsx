import React from 'react';
import {Composition} from 'remotion';
import {Video01} from './scenes/Video01';
import {Ruta2026} from './ruta2026/Ruta2026';
import {TOTAL_FRAMES} from './ruta2026/timeline';
import {Opciones} from './ruta2026/opciones/Opciones';

export const Root: React.FC = () => (
  <>
    <Composition id="Video01" component={Video01} durationInFrames={1938} fps={60} width={1080} height={1920} />
    {/* PROPUESTA · Reel resumen «Nuestro viaje 2026» de TUR4all, 30 fps. Duración calculada en timeline.ts */}
    <Composition id="Ruta2026" component={Ruta2026} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
    {/* PROPUESTAS DE DISEÑO para elegir (fotogramas fijos) */}
    <Composition id="Ruta2026Opciones" component={Opciones} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{opcion: 1}} />
  </>
);
