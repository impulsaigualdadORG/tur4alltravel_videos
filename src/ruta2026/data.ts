// Ruta TUR4all 2026 · contenido y tiempos (v03)
// Fuente: Ruta_TUR4all_2026___destinos_y_escalas_2.xlsx e indicaciones del equipo (21/12/2026).
// Todo es PROPUESTA hasta que Comunicación lo apruebe.
//
// Cada «momento» (beat) muestra una sola cosa: uno o varios pines del mismo lugar y una tarjeta
// con el mismo texto. Así el mapa, la ruta y la tarjeta siempre coinciden.

import {VARIANTE} from './variante';

export type LonLat = [number, number];
export type Kind = 'parada' | 'escala';
export type RegionId = 'espana' | 'espanaCanarias' | 'colombia' | 'europa' | 'peru' | 'eeuu' | 'mundo';

export type Beat = {
  kind: Kind;
  month: string;
  title: string;
  sub?: string;
  pins: {name: string; at: LonLat}[];
  region: RegionId;
  photo?: string;
  ai?: boolean; // imagen generada con IA: se rotula
  hold: number; // segundos con la tarjeta en pantalla
};

// Encuadres del mapa [lonMin, latMin, lonMax, latMax]
export const REGIONS: Record<RegionId, [number, number, number, number]> = {
  espana: [-9.8, 35.6, 4.6, 44.0],
  espanaCanarias: [-14.8, 27.6, 4.8, 44.2],
  colombia: [-79.6, 1.6, -66.8, 11.6],
  europa: [-4.5, 43.6, 15.5, 55.2],
  peru: [-81.5, -18.5, -68.5, -1.0],
  eeuu: [-123, 31, -70, 45],
  mundo: [-128, -28, 26, 60],
};

// Regiones vecinas: el cambio entre ellas no pasa por la vista mundial
export const NEIGHBOURS: [RegionId, RegionId][] = [
  ['espana', 'europa'],
  ['espana', 'espanaCanarias'],
  ['espanaCanarias', 'europa'],
  ['colombia', 'peru'],
];

const MAD: LonLat = [-3.7, 40.42];
const BOG: LonLat = [-74.07, 4.71];
const LIM: LonLat = [-77.04, -12.05];
const BIO: LonLat = [-2.94, 43.26];

const p = (name: string, at: LonLat) => ({name, at});

export const BEATS_MESES: Beat[] = [
  // Enero
  {kind: 'escala', month: 'Enero', title: 'FITUR4all', sub: 'Madrid', pins: [p('FITUR4all', MAD)], region: 'espana', photo: 'fitur_1.jpg', hold: 1.35},
  // Febrero
  {kind: 'escala', month: 'Febrero', title: 'VisitFlandes', sub: 'Bélgica · acción promocional', pins: [p('VisitFlandes', [4.35, 50.85])], region: 'europa', photo: 'visitflandes_2.jpg', hold: 1.35},
  {kind: 'parada', month: 'Febrero', title: 'Colombia', sub: 'Proyecto país', pins: [p('Colombia', BOG)], region: 'colombia', photo: 'colombia_1.jpg', hold: 1.8},
  {kind: 'parada', month: 'Febrero', title: 'Salento, Santa Rosa de Cabal y Calarcá', sub: 'Eje Cafetero', pins: [p('Salento', [-75.57, 4.64]), p('Santa Rosa de Cabal', [-75.62, 4.87]), p('Calarcá', [-75.64, 4.53])], region: 'colombia', photo: 'salento_3.jpg', hold: 2.0},
  {kind: 'parada', month: 'Febrero', title: 'Barranquilla y Sincelejo', sub: 'Caribe colombiano', pins: [p('Barranquilla', [-74.8, 10.96]), p('Sincelejo', [-75.4, 9.3])], region: 'colombia', photo: 'barranquilla_2.jpg', hold: 1.8},
  {kind: 'parada', month: 'Febrero', title: 'Cali y Bucaramanga', sub: 'Trabajo en destino', pins: [p('Cali', [-76.53, 3.45]), p('Bucaramanga', [-73.12, 7.12])], region: 'colombia', photo: 'cali_2.jpg', hold: 1.8},
  {kind: 'escala', month: 'Febrero', title: 'ANATO', sub: 'Bogotá', pins: [p('ANATO', BOG)], region: 'colombia', photo: 'anato_2.jpg', hold: 1.35},
  // Marzo
  {kind: 'parada', month: 'Marzo', title: 'Chía y Bogotá', sub: 'Cundinamarca', pins: [p('Chía', [-74.06, 4.86]), p('Bogotá', BOG)], region: 'colombia', photo: 'bogota_marzo3.jpg', hold: 1.8},
  {kind: 'parada', month: 'Marzo', title: 'Neiva', sub: 'Desierto de la Tatacoa', pins: [p('Neiva', [-75.28, 2.93])], region: 'colombia', photo: 'neiva_tatacoa.jpg', hold: 1.8},
  {kind: 'parada', month: 'Marzo', title: 'Alemania', sub: 'Promoción todo el año', pins: [p('Alemania', [10.4, 51.2])], region: 'europa', photo: 'alemania_15oct.jpg', hold: 1.8},
  {kind: 'escala', month: 'Marzo', title: 'ITB', sub: 'Berlín', pins: [p('ITB', [13.4, 52.52])], region: 'europa', photo: 'itb_berlin.jpg', hold: 1.35},
  // Abril
  {kind: 'escala', month: 'Abril', title: 'GTM', sub: 'Oberhausen', pins: [p('GTM', [6.85, 51.47])], region: 'europa', photo: 'gtm_2.jpg', hold: 1.35},
  {kind: 'parada', month: 'Abril', title: 'Mataró y Vallès Oriental', sub: 'Barcelona', pins: [p('Mataró', [2.44, 41.54]), p('Vallès Oriental', [2.29, 41.61])], region: 'espana', photo: 'mataro_1.jpg', hold: 1.8},
  {kind: 'escala', month: 'Abril', title: 'CEST 2026 y Todo un país de turismo', sub: 'Palma y Madrid', pins: [p('CEST 2026', [2.65, 39.57]), p('Todo un país de turismo', MAD)], region: 'espana', photo: 'cest_2.jpg', hold: 1.9},
  // Mayo
  {kind: 'parada', month: 'Mayo', title: 'Castilla y León', sub: 'Proyecto autonómico', pins: [p('Castilla y León', [-4.72, 41.65])], region: 'espana', photo: 'cyl_3.jpg', hold: 1.8},
  {kind: 'parada', month: 'Mayo', title: 'Murcia, Gijón y Lanzarote', sub: 'Proyectos con destino', pins: [p('Murcia', [-1.13, 37.99]), p('Gijón', [-5.66, 43.53]), p('Lanzarote', [-13.63, 29.04])], region: 'espanaCanarias', photo: 'lanzarote_2.jpg', hold: 1.6},
  // Junio
  {kind: 'parada', month: 'Junio', title: 'Ribeira Sacra', sub: 'Jornada de testeo', pins: [p('Ribeira Sacra', [-7.6, 42.43])], region: 'espana', photo: 'ribeira_3.jpg', hold: 1.8},
  {kind: 'parada', month: 'Junio', title: 'Málaga y Torremolinos', sub: 'Costa del Sol', pins: [p('Málaga', [-4.42, 36.72]), p('Torremolinos', [-4.5, 36.62])], region: 'espana', photo: 'torremolinos_2.jpg', hold: 1.8},
  {kind: 'escala', month: 'Junio', title: 'DES 2026 y Foro de Turismo de Madrid', sub: 'Málaga y Madrid', pins: [p('DES 2026', [-4.42, 36.72]), p('Foro de Turismo', MAD)], region: 'espana', photo: 'des_1.jpg', hold: 1.9},
  {kind: 'escala', month: 'Junio', title: 'ENAT', sub: 'Génova', pins: [p('ENAT', [8.93, 44.41])], region: 'europa', photo: 'enat_3.jpg', hold: 1.35},
  {kind: 'escala', month: 'Junio', title: 'Spain Talks', sub: 'Los Ángeles · promoción de destinos', pins: [p('Spain Talks', [-118.24, 34.05])], region: 'eeuu', photo: 'spaintalks_la.jpg', hold: 1.35},
  // Julio
  {kind: 'escala', month: 'Julio', title: 'Madrid Accessibility Week', sub: 'Madrid', pins: [p('Madrid Accessibility Week', MAD)], region: 'espana', photo: 'maw_1.jpg', hold: 1.6},
  {kind: 'parada', month: 'Julio', title: 'Debagoiena', sub: 'Gipuzkoa', pins: [p('Debagoiena', [-2.49, 43.06])], region: 'espana', photo: 'debagoiena.jpg', hold: 1.8},
  // Septiembre
  {kind: 'parada', month: 'Septiembre', title: 'Comunitat Valenciana', sub: 'Proyecto autonómico', pins: [p('Comunitat Valenciana', [-0.38, 39.47])], region: 'espana', photo: 'cvalenciana_ia_1.jpg', ai: true, hold: 1.8},
  {kind: 'parada', month: 'Septiembre', title: 'Camino Portugués', sub: 'Press trip · periodistas de EE. UU.', pins: [p('Camino Portugués', [-8.64, 42.05])], region: 'espana', photo: 'camino_1.jpg', hold: 1.8},
  {kind: 'escala', month: 'Septiembre', title: 'Congreso de Parálisis Cerebral y Foro Internacional de Turismo', sub: 'Burgos y Roquetas de Mar', pins: [p('Congreso de Parálisis Cerebral', [-3.7, 42.34]), p('Foro Internacional de Turismo', [-2.61, 36.76])], region: 'espana', photo: 'foro_roquetas_2.jpg', hold: 1.9},
  // Octubre
  {kind: 'parada', month: 'Octubre', title: 'Castelldefels', sub: 'Barcelona', pins: [p('Castelldefels', [1.98, 41.28])], region: 'espana', photo: 'castelldefels_2.jpg', hold: 1.8},
  {kind: 'parada', month: 'Octubre', title: 'Marbella', sub: 'Málaga', pins: [p('Marbella', [-4.89, 36.51])], region: 'espana', photo: 'marbella_3.jpg', hold: 1.8},
  {kind: 'escala', month: 'Octubre', title: 'Convención Turespaña y TIS', sub: 'Zaragoza y Sevilla', pins: [p('Convención Turespaña', [-0.89, 41.65]), p('TIS', [-5.98, 37.39])], region: 'espana', photo: 'turespana_1.jpg', hold: 1.6},
  {kind: 'escala', month: 'Octubre', title: 'FETUMI', sub: 'Cuencas Mineras de Asturias', pins: [p('FETUMI', [-5.77, 43.25])], region: 'espana', photo: 'fetumi_1.jpg', hold: 1.8},
  {kind: 'escala', month: 'Octubre', title: 'Nueva York', sub: 'Promoción de destinos', pins: [p('Nueva York', [-74.0, 40.71])], region: 'eeuu', photo: 'nuevayork_1.jpg', hold: 1.35},
  // Indicación del equipo: Perú fue trabajo técnico de campo (no famtrip) y entrega de distintivos
  {kind: 'parada', month: 'Octubre', title: 'Perú', sub: 'Trabajo técnico de campo', pins: [p('Perú', LIM)], region: 'peru', photo: 'peru_visita_3.jpg', hold: 1.8},
  {kind: 'parada', month: 'Octubre', title: 'Distintivos TUR4all', sub: 'Perú · más de 60 recursos', pins: [p('Perú', LIM)], region: 'peru', photo: 'peru_premios.jpg', hold: 1.8},
  // Noviembre
  {kind: 'parada', month: 'Noviembre', title: 'Bizkaia', sub: 'Fam trip · agencias europeas', pins: [p('Bizkaia', BIO)], region: 'espana', photo: 'bilbao_famtrip.jpg', hold: 1.35},
  {kind: 'escala', month: 'Noviembre', title: 'V Congreso Internacional de Turismo Accesible TUR4all', sub: 'Bilbao', pins: [p('V Congreso', BIO)], region: 'espana', photo: 'congreso_3.jpg', hold: 2.0},
  {kind: 'escala', month: 'Noviembre', title: 'TUR4all Connect', sub: 'Bilbao · primera edición', pins: [p('TUR4all Connect', BIO)], region: 'espana', photo: 'connect_1.jpg', hold: 1.8},
  {kind: 'escala', month: 'Noviembre', title: 'INTUR', sub: 'Valladolid', pins: [p('INTUR', [-4.72, 41.65])], region: 'espana', photo: 'intur_fran.jpg', hold: 1.35},
  {kind: 'escala', month: 'Noviembre', title: 'WTM', sub: 'Londres', pins: [p('WTM', [-0.13, 51.51])], region: 'europa', photo: 'wtm_2.jpg', hold: 1.35},
  // Diciembre
  {kind: 'parada', month: 'Diciembre', title: 'Vera', sub: 'Almería', pins: [p('Vera', [-1.86, 37.24])], region: 'espana', photo: 'vera_2.jpg', hold: 1.35},
  {kind: 'escala', month: 'Diciembre', title: 'Chicago', sub: 'Promoción de destinos', pins: [p('Chicago', [-87.63, 41.88])], region: 'eeuu', photo: 'chicago_1.jpg', hold: 1.35},
];

// Versión por territorio (PROPUESTA 23/12/2026): España → Europa → América. Mismas fotos y tarjetas;
// los momentos que juntaban dos sitios lejanos se reagrupan por zona.
const ES = 'España', EU = 'Europa', AM = 'América';
export const BEATS_TERRITORIO: Beat[] = [
  // España · Madrid
  {kind: 'escala', month: ES, title: 'FITUR4all', sub: 'Madrid', pins: [p('FITUR4all', MAD)], region: 'espana', photo: 'fitur_1.jpg', hold: 1.35},
  {kind: 'escala', month: ES, title: 'Foros y Madrid Accessibility Week', sub: 'Todo un país de turismo y Foro de Turismo de Madrid', pins: [p('Madrid', MAD)], region: 'espana', photo: 'maw_1.jpg', hold: 1.6},
  // Andalucía y Canarias
  {kind: 'parada', month: ES, title: 'Málaga y Torremolinos', sub: 'Costa del Sol', pins: [p('Málaga', [-4.42, 36.72]), p('Torremolinos', [-4.5, 36.62])], region: 'espana', photo: 'torremolinos_2.jpg', hold: 1.8},
  {kind: 'escala', month: ES, title: 'DES 2026', sub: 'Málaga', pins: [p('DES 2026', [-4.42, 36.72])], region: 'espana', photo: 'des_1.jpg', hold: 1.35},
  {kind: 'parada', month: ES, title: 'Marbella', sub: 'Málaga', pins: [p('Marbella', [-4.89, 36.51])], region: 'espana', photo: 'marbella_3.jpg', hold: 1.8},
  {kind: 'parada', month: ES, title: 'Vera', sub: 'Almería', pins: [p('Vera', [-1.86, 37.24])], region: 'espana', photo: 'vera_2.jpg', hold: 1.35},
  {kind: 'escala', month: ES, title: 'TIS y Foro Internacional de Turismo', sub: 'Sevilla y Roquetas de Mar', pins: [p('TIS', [-5.98, 37.39]), p('Foro Internacional de Turismo', [-2.61, 36.76])], region: 'espana', photo: 'foro_roquetas_2.jpg', hold: 1.6},
  {kind: 'parada', month: ES, title: 'Lanzarote', sub: 'Canarias', pins: [p('Lanzarote', [-13.63, 29.04])], region: 'espanaCanarias', photo: 'lanzarote_2.jpg', hold: 1.6},
  // Mediterráneo, Cataluña y Aragón
  {kind: 'parada', month: ES, title: 'Murcia y Comunitat Valenciana', sub: 'Proyectos en destino', pins: [p('Murcia', [-1.13, 37.99]), p('Comunitat Valenciana', [-0.38, 39.47])], region: 'espana', photo: 'cvalenciana_ia_1.jpg', ai: true, hold: 1.8},
  {kind: 'escala', month: ES, title: 'CEST 2026', sub: 'Palma', pins: [p('CEST 2026', [2.65, 39.57])], region: 'espana', photo: 'cest_2.jpg', hold: 1.35},
  {kind: 'parada', month: ES, title: 'Mataró y Vallès Oriental', sub: 'Barcelona', pins: [p('Mataró', [2.44, 41.54]), p('Vallès Oriental', [2.29, 41.61])], region: 'espana', photo: 'mataro_1.jpg', hold: 1.8},
  {kind: 'parada', month: ES, title: 'Castelldefels', sub: 'Barcelona', pins: [p('Castelldefels', [1.98, 41.28])], region: 'espana', photo: 'castelldefels_2.jpg', hold: 1.8},
  {kind: 'escala', month: ES, title: 'Convención de Turespaña', sub: 'Zaragoza', pins: [p('Convención Turespaña', [-0.89, 41.65])], region: 'espana', photo: 'turespana_1.jpg', hold: 1.35},
  // Norte
  {kind: 'parada', month: ES, title: 'Ribeira Sacra', sub: 'Jornada de testeo', pins: [p('Ribeira Sacra', [-7.6, 42.43])], region: 'espana', photo: 'ribeira_3.jpg', hold: 1.8},
  {kind: 'parada', month: ES, title: 'Camino Portugués', sub: 'Press trip · periodistas de EE. UU.', pins: [p('Camino Portugués', [-8.64, 42.05])], region: 'espana', photo: 'camino_1.jpg', hold: 1.8},
  {kind: 'parada', month: ES, title: 'Gijón y FETUMI', sub: 'Asturias', pins: [p('Gijón', [-5.66, 43.53]), p('FETUMI', [-5.77, 43.25])], region: 'espana', photo: 'fetumi_1.jpg', hold: 1.6},
  {kind: 'parada', month: ES, title: 'Castilla y León', sub: 'Proyecto autonómico', pins: [p('Castilla y León', [-4.72, 41.65])], region: 'espana', photo: 'cyl_3.jpg', hold: 1.8},
  {kind: 'escala', month: ES, title: 'Congreso de Parálisis Cerebral e INTUR', sub: 'Burgos y Valladolid', pins: [p('Congreso de Parálisis Cerebral', [-3.7, 42.34]), p('INTUR', [-4.72, 41.65])], region: 'espana', photo: 'intur_fran.jpg', hold: 1.6},
  // Euskadi
  {kind: 'parada', month: ES, title: 'Debagoiena', sub: 'Gipuzkoa', pins: [p('Debagoiena', [-2.49, 43.06])], region: 'espana', photo: 'debagoiena.jpg', hold: 1.8},
  {kind: 'parada', month: ES, title: 'Bizkaia', sub: 'Fam trip · agencias europeas', pins: [p('Bizkaia', BIO)], region: 'espana', photo: 'bilbao_famtrip.jpg', hold: 1.35},
  {kind: 'escala', month: ES, title: 'V Congreso Internacional de Turismo Accesible TUR4all', sub: 'Bilbao', pins: [p('V Congreso', BIO)], region: 'espana', photo: 'congreso_3.jpg', hold: 2.0},
  {kind: 'escala', month: ES, title: 'TUR4all Connect', sub: 'Bilbao · primera edición', pins: [p('TUR4all Connect', BIO)], region: 'espana', photo: 'connect_1.jpg', hold: 1.8},
  // Europa
  {kind: 'escala', month: EU, title: 'VisitFlandes', sub: 'Bélgica · acción promocional', pins: [p('VisitFlandes', [4.35, 50.85])], region: 'europa', photo: 'visitflandes_2.jpg', hold: 1.35},
  {kind: 'escala', month: EU, title: 'WTM', sub: 'Londres', pins: [p('WTM', [-0.13, 51.51])], region: 'europa', photo: 'wtm_2.jpg', hold: 1.35},
  {kind: 'escala', month: EU, title: 'ENAT', sub: 'Génova', pins: [p('ENAT', [8.93, 44.41])], region: 'europa', photo: 'enat_3.jpg', hold: 1.35},
  {kind: 'parada', month: EU, title: 'Alemania', sub: 'Promoción todo el año', pins: [p('Alemania', [10.4, 51.2])], region: 'europa', photo: 'alemania_15oct.jpg', hold: 1.8},
  {kind: 'escala', month: EU, title: 'ITB', sub: 'Berlín', pins: [p('ITB', [13.4, 52.52])], region: 'europa', photo: 'itb_berlin.jpg', hold: 1.35},
  {kind: 'escala', month: EU, title: 'GTM', sub: 'Oberhausen', pins: [p('GTM', [6.85, 51.47])], region: 'europa', photo: 'gtm_2.jpg', hold: 1.35},
  // América
  {kind: 'parada', month: AM, title: 'Colombia', sub: 'Proyecto país', pins: [p('Colombia', BOG)], region: 'colombia', photo: 'colombia_1.jpg', hold: 1.8},
  {kind: 'parada', month: AM, title: 'Salento, Santa Rosa de Cabal y Calarcá', sub: 'Eje Cafetero', pins: [p('Salento', [-75.57, 4.64]), p('Santa Rosa de Cabal', [-75.62, 4.87]), p('Calarcá', [-75.64, 4.53])], region: 'colombia', photo: 'salento_3.jpg', hold: 2.0},
  {kind: 'parada', month: AM, title: 'Barranquilla y Sincelejo', sub: 'Caribe colombiano', pins: [p('Barranquilla', [-74.8, 10.96]), p('Sincelejo', [-75.4, 9.3])], region: 'colombia', photo: 'barranquilla_2.jpg', hold: 1.8},
  {kind: 'parada', month: AM, title: 'Cali y Bucaramanga', sub: 'Trabajo en destino', pins: [p('Cali', [-76.53, 3.45]), p('Bucaramanga', [-73.12, 7.12])], region: 'colombia', photo: 'cali_2.jpg', hold: 1.8},
  {kind: 'parada', month: AM, title: 'Neiva', sub: 'Desierto de la Tatacoa', pins: [p('Neiva', [-75.28, 2.93])], region: 'colombia', photo: 'neiva_tatacoa.jpg', hold: 1.8},
  {kind: 'parada', month: AM, title: 'Chía y Bogotá', sub: 'Cundinamarca', pins: [p('Chía', [-74.06, 4.86]), p('Bogotá', BOG)], region: 'colombia', photo: 'bogota_marzo3.jpg', hold: 1.8},
  {kind: 'escala', month: AM, title: 'ANATO', sub: 'Bogotá', pins: [p('ANATO', BOG)], region: 'colombia', photo: 'anato_2.jpg', hold: 1.35},
  {kind: 'parada', month: AM, title: 'Perú', sub: 'Trabajo técnico de campo', pins: [p('Perú', LIM)], region: 'peru', photo: 'peru_visita_3.jpg', hold: 1.8},
  {kind: 'parada', month: AM, title: 'Distintivos TUR4all', sub: 'Perú · más de 60 recursos', pins: [p('Perú', LIM)], region: 'peru', photo: 'peru_premios.jpg', hold: 1.8},
  {kind: 'escala', month: AM, title: 'Spain Talks', sub: 'Los Ángeles · promoción de destinos', pins: [p('Spain Talks', [-118.24, 34.05])], region: 'eeuu', photo: 'spaintalks_la.jpg', hold: 1.35},
  {kind: 'escala', month: AM, title: 'Nueva York', sub: 'Promoción de destinos', pins: [p('Nueva York', [-74.0, 40.71])], region: 'eeuu', photo: 'nuevayork_1.jpg', hold: 1.35},
  {kind: 'escala', month: AM, title: 'Chicago', sub: 'Promoción de destinos', pins: [p('Chicago', [-87.63, 41.88])], region: 'eeuu', photo: 'chicago_1.jpg', hold: 1.35},
];

export const BEATS: Beat[] = VARIANTE === 'territorio' ? BEATS_TERRITORIO : BEATS_MESES;

// Cierre: entidades del Excel marcadas «Cierre (agradecimientos)».
// Agradecimientos: lista de Comunicación (23/12/2026), 78 entidades, sin agrupar («tumulto»: muchas entidades,
// todo el ancho seguro). Orden de la lista recibida; el orden en pantalla se mezcla en scenes.tsx.
// PENDIENTE: lista definitiva; Universidad de Murcia o UCAM.
export const COMPANEROS: string[] = [
  "SETUR",
  "SEGITTUR – Destinos Turísticos Inteligentes",
  "Turespaña",
  "Spain for All Advisory Board",
  "Instituto Nacional de Seguridad y Salud en el Trabajo",
  "Ministerio de Hacienda",
  "Diputación Foral de Bizkaia",
  "Junta de Castilla y León",
  "Gobierno de Aragón",
  "Turismo de Galicia",
  "Turisme Comunitat Valenciana",
  "Fundació Visit València",
  "Agència Catalana de Turisme",
  "Turismo de la Región de Murcia",
  "Turismo de Lanzarote",
  "VisitFlanders",
  "ONAT – Oficina Nacional Alemana de Turismo",
  "Oficina Española de Turismo de Los Ángeles",
  "Oficina Española de Turismo de Chicago",
  "Oficina Española de Turismo de Nueva York",
  "Ayuntamiento de Mataró",
  "Ayuntamiento de Torremolinos",
  "Ayuntamiento de Valladolid",
  "Ayuntamiento de Castelldefels",
  "Ayuntamiento de Marbella",
  "Ayuntamiento de Vera",
  "Divertia Gijón",
  "Consell Comarcal del Vallès Oriental",
  "Consorcio de Turismo de Ribeira Sacra",
  "Turismo y Planificación Costa del Sol",
  "Debagoiena",
  "Sociedad Mixta para la Promoción del Turismo de Valladolid",
  "MINCETUR – Perú",
  "División de Turismo de Montevideo",
  "Instituto Costarricense de Turismo",
  "Ministerio de Comercio, Industria y Turismo de Colombia",
  "FUMDIR",
  "Gobernación de Cundinamarca",
  "Alcaldía de Salento",
  "Alcaldía de Santa Rosa de Cabal",
  "Alcaldía de Barranquilla",
  "Alcaldía de Sincelejo",
  "Alcaldía de Cali",
  "Alcaldía de Bucaramanga",
  "Alcaldía de Chía",
  "Alcaldía de Bogotá",
  "Alcaldía de Neiva",
  "Paradores",
  "FITUR – IFEMA Madrid",
  "INTUR",
  "ENAT",
  "ONU Turismo",
  "ANATO",
  "ITB Berlin",
  "Germany Travel Mart (GTM)",
  "World Travel Market (WTM)",
  "Digital Enterprise Show (DES)",
  "Tourism Innovation Summit (TIS)",
  "FETUMI",
  "Foro de Turismo de Madrid",
  "Universidad Nebrija",
  "Universidad de Murcia",
  "Civitatis",
  "iUrban",
  "lastminute.com",
  "Cabify",
  "Motion",
  "Alcaldía de Calarcá",
  "Ayuntamiento de Málaga",
  "CEST",
  "elDiario.es",
  "Madrid Accessibility Week",
  "Foro Internacional de Turismo de Roquetas de Mar",
  "Congreso de Parálisis Cerebral",
  "Universidad de Burgos",
  "Xacobeo – Camino Portugués",
  "Turgalicia",
  "Belvera",
  "Travelhub",
  // Añadidos el 23/12 (12:38). PENDIENTE decidir: Gobierno de España o solo SETUR, HABI, Music for All,
  // Divertia Gijón / Ayuntamiento de Gijón, Galiwonders, Universidad de Murcia o UCAM.
  "IDT – Instituto Distrital de Turismo de Bogotá",
  "Xunta de Galicia",
  "Swiss Butter Restaurant",
  "Cámara de la Diversidad de Colombia",
  "Inteligencia Turística",
  "Ayuntamiento de Lorca",
  "Fundación ONCE",
  "Ayuntamiento de Madrid",
];

// PENDIENTE de validar con el equipo
export const CIFRAS = [
  {n: 8, label: 'países'},
  {n: 29, label: 'paradas'},
  {n: 23, label: 'escalas'},
];

export const VISITED_COUNTRIES = ['724', '170', '604', '276', '840', '826', '380', '056'];

// Duraciones de las escenas fijas (s)
export const SCENES = {intro: 3, leyenda: 2.8, cierre: 12, outro: 7}; // cierre: 3 pantallas de agradecimientos

