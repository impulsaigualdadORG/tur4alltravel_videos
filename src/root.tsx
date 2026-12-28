import React from 'react';
import {Composition} from 'remotion';
import {Video01} from './scenes/Video01';
import {Ruta2026} from './ruta2026/Ruta2026';
import {TOTAL_FRAMES} from './ruta2026/timeline';
import {Opciones} from './ruta2026/opciones/Opciones';
import {Ruta2026V4} from './ruta2026/v4/Ruta2026V4';
import {Ruta2026V5} from './ruta2026/v5/Ruta2026V5';
import {Portada, PortadaDirector} from './ruta2026/Portadas';
import {Ruta2026H} from './ruta2026/v5/Ruta2026H';

export const Root: React.FC = () => (
  <>
    <Composition id="Video01" component={Video01} durationInFrames={1938} fps={60} width={1080} height={1920} />
    {/* PROPUESTA · Reel resumen «Nuestro viaje 2026» de TUR4all, 30 fps. Duración calculada en timeline.ts */}
    <Composition id="Ruta2026" component={Ruta2026} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
    {/* PROPUESTAS de diseño 4 y 5 en vídeo completo (pendientes de elección) */}
    <Composition id="Ruta2026V4" component={Ruta2026V4} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PortadaRutaV" component={Portada} durationInFrames={60} fps={30} width={1080} height={1920} defaultProps={{formato: 'v' as const}} />
    <Composition id="PortadaRutaH" component={Portada} durationInFrames={60} fps={30} width={1920} height={1080} defaultProps={{formato: 'h' as const}} />
    <Composition id="PortadaDirector" component={PortadaDirector} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="Ruta2026H" component={Ruta2026H} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="Ruta2026V5" component={Ruta2026V5} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
    {/* PROPUESTAS DE DISEÑO para elegir (fotogramas fijos) */}
    <Composition id="Ruta2026Opciones" component={Opciones} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{opcion: 1}} />
  </>
);
