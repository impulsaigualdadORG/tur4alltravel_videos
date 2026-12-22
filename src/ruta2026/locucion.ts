// Ruta TUR4all 2026 · Guion 3 «Institucional cálido» (elegido por Comunicación el 22/12/2026)
// Cada frase entra cuando su contenido está en pantalla (tiempos alineados con las tarjetas).
// sub: true solo cuando lo que dice la voz NO está ya escrito en pantalla en ese momento.
// PENDIENTE: los tiempos son provisionales; se ajustarán al audio real cuando llegue la locución.

export type Linea = {
  start: number; // segundos
  texto: string; // lo que dice la voz, tal como se escribe en pantalla
  voz: string; // texto para ElevenLabs (números en letra, pronunciación de TUR4all)
  sub: boolean;
  por: string; // por qué lleva o no subtítulo
  trozos?: {texto: string; start: number; end: number}[]; // subtítulo dividido en bloques legibles
};

export const LOCUCION: Linea[] = [
  {start: 0.6, texto: 'Nuestro viaje de 2026: un año trabajando por un turismo accesible.', voz: 'Nuestro viaje de dos mil veintiséis: un año trabajando por un turismo accesible.', sub: false, por: 'En pantalla: «Nuestro viaje 2026» y «Un año de turismo accesible».'},
  {start: 6.0, texto: 'Empezamos en FITUR4all, en Madrid.', voz: 'Empezamos en Fitur for ol, en Madrid.', sub: false, por: 'Tarjeta «FITUR4all · Madrid».'},
  {start: 10.2, texto: 'En febrero llevamos el proyecto país a Colombia, del Caribe al Eje Cafetero.', voz: 'En febrero llevamos el proyecto país a Colombia, del Caribe al Eje Cafetero.', sub: true, por: 'Resume varias tarjetas que no están a la vez en pantalla.',
    trozos: [
      {texto: 'En febrero llevamos\nel proyecto país a Colombia,', start: 10.2, end: 12.9},
      {texto: 'del Caribe al Eje Cafetero.', start: 12.9, end: 15.4},
    ]},
  {start: 21.6, texto: 'En marzo seguimos en Cundinamarca y Neiva, y promocionamos el turismo accesible en Alemania.', voz: 'En marzo seguimos en Cundinamarca y Neiva, y promocionamos el turismo accesible en Alemania.', sub: true, por: '«Promocionamos el turismo accesible» no está escrito en pantalla.',
    trozos: [
      {texto: 'En marzo seguimos\nen Cundinamarca y Neiva,', start: 21.6, end: 24.5},
      {texto: 'y promocionamos\nel turismo accesible en Alemania.', start: 24.5, end: 27.9},
    ]},
  {start: 32.5, texto: 'En abril, trabajo en destino en Mataró y el Vallès Oriental.', voz: 'En abril, trabajo en destino en Mataró y el Vallés Oriental.', sub: false, por: 'Tarjeta «Mataró y Vallès Oriental».'},
  {start: 36.8, texto: 'En mayo, Castilla y León, Murcia, Gijón y Lanzarote.', voz: 'En mayo, Castilla y León, Murcia, Gijón y Lanzarote.', sub: false, por: 'Tarjetas «Castilla y León» y «Murcia, Gijón y Lanzarote».'},
  {start: 41.6, texto: 'En junio, Ribeira Sacra y la Costa del Sol, y presencia en Génova y Los Ángeles.', voz: 'En junio, Ribeira Sacra y la Costa del Sol, y presencia en Génova y Los Ángeles.', sub: true, por: 'Génova y Los Ángeles se nombran antes de que salgan sus tarjetas.',
    trozos: [
      {texto: 'En junio, Ribeira Sacra\ny la Costa del Sol,', start: 41.6, end: 44.4},
      {texto: 'y presencia en Génova\ny Los Ángeles.', start: 44.4, end: 47.0},
    ]},
  {start: 53.4, texto: 'En julio, Madrid y Debagoiena.', voz: 'En julio, Madrid y Debagoiena.', sub: false, por: 'Tarjetas «Madrid Accessibility Week» y «Debagoiena».'},
  {start: 57.4, texto: 'En septiembre, la Comunitat Valenciana y el Camino Portugués.', voz: 'En septiembre, la Comunitat Valenciana y el Camino Portugués.', sub: false, por: 'Tarjetas «Comunitat Valenciana» y «Camino Portugués».'},
  {start: 75.4, texto: 'En octubre, más de 60 recursos de Perú recibieron el distintivo TUR4all.', voz: 'En octubre, más de sesenta recursos de Perú recibieron el distintivo tur for ol.', sub: false, por: 'Tarjeta «Distintivos TUR4all · Perú · más de 60 recursos».'},
  {start: 82.2, texto: 'En noviembre celebramos en Bilbao el V Congreso Internacional de Turismo Accesible y el primer TUR4all Connect.', voz: 'En noviembre celebramos en Bilbao el quinto Congreso Internacional de Turismo Accesible y el primer tur for ol Connect.', sub: false, por: 'Tarjetas del V Congreso y de «TUR4all Connect · Bilbao · primera edición».'},
  {start: 90.7, texto: 'Y cerramos el año en Vera y en Chicago.', voz: 'Y cerramos el año en Vera y en Chicago.', sub: false, por: 'Tarjetas «Vera» y «Chicago».'},
  {start: 95.2, texto: 'Gracias a las entidades que nos han acompañado.', voz: 'Gracias a las entidades que nos han acompañado.', sub: false, por: 'En pantalla: «Compañeros de viaje · Gracias por acompañarnos en 2026».'},
  {start: 101.0, texto: '8 países, 29 paradas y 23 escalas. Próximo destino: 2027.', voz: 'Ocho países, veintinueve paradas y veintitrés escalas. Próximo destino: dos mil veintisiete.', sub: false, por: 'Cifras y «Próximo destino: 2027» en pantalla.'},
];

export const SUBTITULOS = LOCUCION.filter((l) => l.sub).flatMap((l) => l.trozos ?? []);
