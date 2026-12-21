// Ruta TUR4all 2026 · contenido y tiempos
// Fuente: Ruta_TUR4all_2026___destinos_y_escalas_2.xlsx (equipo TUR4all) y estructura propuesta del 18/12/2026.
// Todo es PROPUESTA hasta que Comunicación lo apruebe. Tiempos en segundos.

export type LonLat = [number, number];

export type Parada = {name: string; at: LonLat};
export type Card = {photo: string | null; title: string; sub?: string; tag?: 'Parada' | 'Escala'; ai?: boolean};
export type Stamp = {title: string; place: string; month: string; at?: LonLat; featured?: boolean};

export type Segment = {
  id: string;
  month: string;
  start: number;
  end: number;
  focus: LonLat;
  zoom: number;
  paradas: Parada[];
  cards: Card[];
  stamps: Stamp[];
};

const P = (name: string, lon: number, lat: number): Parada => ({name, at: [lon, lat]});

export const TIMING = {
  intro: [0, 3],
  leyenda: [3, 6],
  cierre: [75, 83],
  outro: [83, 90],
  total: 90,
} as const;

export const SEGMENTS: Segment[] = [
  {
    id: 'enero', month: 'Enero', start: 6, end: 9, focus: [-3.7, 40.4], zoom: 9,
    paradas: [], cards: [],
    stamps: [{title: 'FITUR4all', place: 'Madrid', month: 'enero', at: [-3.7, 40.42]}],
  },
  {
    id: 'colombia', month: 'Febrero y marzo', start: 9, end: 18, focus: [-74.8, 6.2], zoom: 4.6,
    paradas: [
      P('Colombia', -74.3, 4.6), P('Salento', -75.57, 4.64), P('Santa Rosa de Cabal', -75.62, 4.87),
      P('Calarcá', -75.64, 4.53), P('Barranquilla', -74.8, 10.96), P('Sincelejo', -75.4, 9.3),
      P('Cali', -76.53, 3.45), P('Bucaramanga', -73.12, 7.12), P('Chía', -74.06, 4.86),
      P('Bogotá', -74.07, 4.71), P('Neiva', -75.28, 2.93),
    ],
    cards: [
      {photo: 'bogota_marzo3.jpg', title: 'Colombia', sub: 'Bogotá · Museo Nacional'},
      {photo: 'cali_2.jpg', title: 'Cali', sub: 'Trabajo en destino'},
      {photo: 'neiva_tatacoa.jpg', title: 'Neiva', sub: 'Desierto de la Tatacoa'},
      {photo: 'salento_3.jpg', title: 'Salento', sub: 'Eje Cafetero'},
      {photo: 'bucaramanga_1.jpg', title: 'Bucaramanga', sub: 'Trabajo en destino'},
    ],
    stamps: [{title: 'ANATO', place: 'Bogotá', month: 'febrero', at: [-74.07, 4.71]}],
  },
  {
    id: 'europa', month: 'Febrero a abril', start: 18, end: 23, focus: [8.5, 51], zoom: 5,
    paradas: [P('Alemania', 10.4, 51.2)],
    cards: [{photo: 'alemania_DSC0155.jpg', title: 'Alemania', sub: 'Promoción todo el año'}],
    stamps: [
      {title: 'VisitFlandes', place: 'Bélgica', month: 'febrero', at: [4.35, 50.85]},
      {title: 'ITB', place: 'Berlín', month: 'marzo', at: [13.4, 52.52]},
      {title: 'GTM', place: 'Oberhausen', month: 'abril', at: [6.85, 51.47]},
    ],
  },
  {
    id: 'abril-mayo', month: 'Abril y mayo', start: 23, end: 32, focus: [-6, 37.5], zoom: 5.6,
    paradas: [
      P('Mataró', 2.44, 41.54), P('Vallès Oriental', 2.29, 41.61), P('Castilla y León', -4.72, 41.65),
      P('Murcia', -1.13, 37.99), P('Lanzarote', -13.63, 29.04), P('Gijón', -5.66, 43.53),
    ],
    cards: [
      {photo: 'mataro_1.jpg', title: 'Mataró', sub: 'Formación en destino'},
      {photo: 'valles_2.jpg', title: 'Vallès Oriental', sub: 'Barcelona'},
      {photo: 'cyl_3.jpg', title: 'Castilla y León', sub: 'Proyecto autonómico'},
    ],
    stamps: [
      {title: 'CEST 2026', place: 'Palma', month: 'abril', at: [2.65, 39.57]},
      {title: 'Todo un país de turismo', place: 'Madrid', month: 'abril', at: [-3.7, 40.42]},
    ],
  },
  {
    id: 'junio', month: 'Junio', start: 32, end: 40, focus: [-5.5, 39.5], zoom: 6.5,
    paradas: [P('Ribeira Sacra', -7.6, 42.43), P('Málaga', -4.42, 36.72), P('Torremolinos', -4.5, 36.62)],
    cards: [
      {photo: 'ribeira_3.jpg', title: 'Ribeira Sacra', sub: 'Lugo y Ourense'},
      {photo: 'torremolinos_2.jpg', title: 'Torremolinos', sub: 'Málaga'},
    ],
    stamps: [
      {title: 'Spain Talks', place: 'Los Ángeles', month: 'junio'},
      {title: 'ENAT', place: 'Génova', month: 'junio'},
      {title: 'DES 2026', place: 'Málaga', month: 'junio', at: [-4.42, 36.72]},
      {title: 'Foro de Turismo', place: 'Madrid', month: 'junio', at: [-3.7, 40.42]},
    ],
  },
  {
    id: 'julio', month: 'Julio', start: 40, end: 45, focus: [-2.49, 43.06], zoom: 9,
    paradas: [P('Debagoiena', -2.49, 43.06)],
    cards: [{photo: 'debagoiena.jpg', title: 'Debagoiena', sub: 'Gipuzkoa'}],
    stamps: [{title: 'Madrid Accessibility Week', place: 'Madrid', month: 'julio', at: [-3.7, 40.42]}],
  },
  {
    id: 'septiembre', month: 'Septiembre', start: 45, end: 51, focus: [-4.5, 40.2], zoom: 6.5,
    paradas: [P('Comunitat Valenciana', -0.38, 39.47), P('Camino Portugués', -8.64, 42.05)],
    cards: [
      {photo: 'camino_1.jpg', title: 'Camino Portugués', sub: 'Camino de Santiago'},
      // Imagen generada con IA aportada por el equipo (21/12/2026): se rotula como tal.
      {photo: 'cvalenciana_ia_1.jpg', title: 'Comunitat Valenciana', sub: 'Proyecto autonómico', ai: true},
    ],
    stamps: [
      {title: 'Congreso de Parálisis Cerebral', place: 'Burgos', month: 'septiembre', at: [-3.7, 42.34]},
      {title: 'Foro Internacional de Turismo', place: 'Roquetas de Mar', month: 'septiembre', at: [-2.61, 36.76]},
    ],
  },
  {
    id: 'octubre-peru', month: 'Octubre', start: 51, end: 56, focus: [-74.5, -12.5], zoom: 4.6,
    // Indicación del equipo (21/12/2026): solo Perú como destino, con famtrip y entrega de distintivos.
    paradas: [P('Perú', -73.5, -12.5)],
    cards: [
      {photo: 'peru_visita_3.jpg', title: 'Perú', sub: 'Famtrip'},
      {photo: 'peru_premios.jpg', title: 'Distintivos TUR4all', sub: 'Más de 60 recursos'},
    ],
    stamps: [{title: 'Nueva York', place: 'Acción promocional', month: 'octubre'}],
  },
  {
    id: 'octubre-espana', month: 'Octubre', start: 56, end: 62, focus: [-3.5, 39.5], zoom: 6.2,
    paradas: [P('Castelldefels', 1.98, 41.28), P('Marbella', -4.89, 36.51)],
    cards: [
      {photo: 'castelldefels_2.jpg', title: 'Castelldefels', sub: 'Barcelona'},
      {photo: 'marbella_3.jpg', title: 'Marbella', sub: 'Málaga'},
      {photo: 'fetumi_1.jpg', title: 'FETUMI', sub: 'Cuencas Mineras de Asturias', tag: 'Escala'},
    ],
    stamps: [
      {title: 'Convención Turespaña', place: 'Zaragoza', month: 'octubre', at: [-0.89, 41.65]},
      {title: 'FETUMI', place: 'Asturias', month: 'octubre', at: [-5.77, 43.25]},
      {title: 'TIS', place: 'Sevilla', month: 'octubre', at: [-5.98, 37.39]},
    ],
  },
  {
    id: 'noviembre', month: 'Noviembre', start: 62, end: 71, focus: [-2.94, 43.26], zoom: 9,
    paradas: [P('Bizkaia', -2.94, 43.26)],
    cards: [
      // PENDIENTE: fotos del V Congreso, de TUR4all Connect y de Bizkaia.
      {photo: 'congreso_3.jpg', title: 'V Congreso TUR4all', sub: 'Bilbao', tag: 'Escala'},
      {photo: null, title: 'TUR4all Connect', sub: 'Primera edición', tag: 'Escala'},
    ],
    stamps: [
      {title: 'V Congreso TUR4all', place: 'Bilbao', month: 'noviembre', featured: true, at: [-2.94, 43.26]},
      {title: 'TUR4all Connect', place: 'Primera edición', month: 'noviembre', featured: true},
      {title: 'WTM', place: 'Londres', month: 'noviembre', at: [-0.13, 51.51]},
      {title: 'INTUR', place: 'Valladolid', month: 'noviembre', at: [-4.72, 41.65]},
    ],
  },
  {
    id: 'diciembre', month: 'Diciembre', start: 71, end: 75, focus: [-1.86, 37.24], zoom: 8,
    paradas: [P('Vera', -1.86, 37.24)],
    cards: [],
    stamps: [
      {title: 'Chicago', place: 'Acción promocional', month: 'diciembre'},
    ],
  },
];

// Cierre: entidades del Excel marcadas «Cierre (agradecimientos)».
export const COMPANEROS = [
  'SETUR',
  'SEGITTUR · Destinos Turísticos Inteligentes',
  'Spain For All Advisory Board',
  'Instituto Nacional de Seguridad y Salud en el Trabajo',
  'Ministerio de Hacienda',
  'Universidad de Nebrija',
  'Universidad de Murcia', // PENDIENTE: la nota del Excel menciona UCAM
];

// PENDIENTE de validar con el equipo: recuento derivado del Excel.
export const CIFRAS = [
  {n: 8, label: 'países'},
  {n: 29, label: 'paradas'}, // 31 del Excel sin Lima y Cuzco por separado
  {n: 23, label: 'escalas'}, // 24 del Excel sin Innovación Turística Perú (era una ponencia)
];

export const VISITED_COUNTRIES = ['724', '170', '604', '276', '840', '826', '380', '056'];
