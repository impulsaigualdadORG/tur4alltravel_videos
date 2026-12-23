// Ruta TUR4all 2026 · Guion 3 ampliado (20 frases), aprobado por Comunicación el 22/12/2026.
// Toma: public/ruta2026/audio/locucion_elevenlabs_daniel_toma2.mp3 (voz «Daniel - Young, Incredibly Natural», Eleven v4).
// - start: segundo del vídeo en que entra la frase (alineado con sus tarjetas).
// - src: tramo de la frase en la toma (segundos), medido por las pausas reales de la voz.
// - sub: subtítulos de la frase, en bloques de una o dos líneas. null = sin subtítulo porque la pantalla ya
//   muestra ese mismo texto. Criterio: literal cuando se lee con comodidad; si no, condensado (sin muletillas
//   ni lo que ya está escrito en pantalla), buscando ≤ 15–16 caracteres por segundo.
//   Cada bloque empieza en proporción a sus caracteres dentro de la frase, salvo que lleve «desde» (0–1).

export type Bloque = {t: string; desde?: number};
export type Linea = {
  start: number;
  src: [number, number];
  texto: string; // lo que dice la voz, tal como se escribe
  voz: string; // texto enviado a ElevenLabs
  sub: Bloque[] | null;
  por: string;
};

export const LOCUCION: Linea[] = [
  {start: 0.6, src: [0.13, 4.57], texto: 'Nuestro viaje de 2026: un año trabajando por un turismo accesible.', voz: 'Nuestro viaje de dos mil veintiséis: un año trabajando por un turismo accesible.',
    sub: null, por: 'La intro ya muestra «Nuestro viaje 2026» y «Un año de turismo accesible».'},
  {start: 6.0, src: [5.18, 8.62], texto: 'Empezamos en FITUR4all, en Madrid, y seguimos en Flandes.', voz: 'Empezamos en Fitur for ol, en Madrid, y seguimos en Flandes.',
    sub: [{t: 'Empezamos en FITUR4all,\nen Madrid,'}, {t: 'y seguimos en Flandes.'}], por: 'Literal.'},
  {start: 10.6, src: [9.17, 13.32], texto: 'En febrero llevamos el proyecto país a Colombia, del Eje Cafetero al Caribe.', voz: 'En febrero llevamos el proyecto país a Colombia, del Eje Cafetero al Caribe.',
    sub: [{t: 'En febrero, proyecto país\nen Colombia:'}, {t: 'del Eje Cafetero al Caribe.'}], por: 'Condensado.'},
  {start: 17.5, src: [13.83, 17.3], texto: 'Seguimos en Cali y Bucaramanga, y en la feria ANATO, en Bogotá.', voz: 'Seguimos en Cali y Bucaramanga, y en la feria Anato, en Bogotá.',
    sub: [{t: 'Cali, Bucaramanga\ny la feria ANATO, en Bogotá.'}], por: 'Condensado.'},
  {start: 21.6, src: [17.87, 22.83], texto: 'En marzo seguimos en Cundinamarca y Neiva, y promocionamos el turismo accesible en Alemania.', voz: 'En marzo seguimos en Cundinamarca y Neiva, y promocionamos el turismo accesible en Alemania.',
    sub: [{t: 'En marzo, Cundinamarca\ny Neiva,'}, {t: 'y promoción del turismo\naccesible en Alemania.'}], por: 'Condensado.'},
  {start: 28.3, src: [23.35, 26.65], texto: 'Después, la ITB de Berlín y la GTM de Oberhausen.', voz: 'Después, la i te be de Berlín y la ge te eme de Oberhausen.',
    sub: [{t: 'La ITB de Berlín\ny la GTM de Oberhausen.'}], por: 'Sin «Después».'},
  {start: 32.2, src: [27.15, 30.92], texto: 'En abril, Mataró y el Vallès Oriental, y congresos en Palma y Madrid.', voz: 'En abril, Mataró y el Vallés Oriental, y congresos en Palma y Madrid.',
    sub: [{t: 'En abril, Mataró\ny el Vallès Oriental,'}, {t: 'y congresos en Palma\ny Madrid.'}], por: 'Literal.'},
  {start: 36.8, src: [31.5, 34.81], texto: 'En mayo, Castilla y León, Murcia, Gijón y Lanzarote.', voz: 'En mayo, Castilla y León, Murcia, Gijón y Lanzarote.',
    sub: [{t: 'En mayo, Castilla y León,\nMurcia, Gijón y Lanzarote.'}], por: 'Literal.'},
  {start: 41.3, src: [35.29, 37.45], texto: 'En junio, Ribeira Sacra y la Costa del Sol,', voz: 'En junio, Ribeira Sacra y la Costa del Sol,',
    sub: [{t: 'En junio, Ribeira Sacra\ny la Costa del Sol,'}], por: 'Literal.'},
  {start: 44.2, src: [37.59, 42.74], texto: 'jornadas en Málaga y Madrid, la red europea ENAT en Génova y Spain Talks en Los Ángeles.', voz: 'jornadas en Málaga y Madrid, la red europea Enat en Génova y Spain Talks en Los Ángeles.',
    sub: [{t: 'jornadas en Málaga y Madrid,\nENAT en Génova'}, {t: 'y Spain Talks\nen Los Ángeles.'}], por: 'Sin «la red europea».'},
  {start: 52.9, src: [43.2, 46.33], texto: 'En julio, la semana de la accesibilidad en Madrid y Debagoiena.', voz: 'En julio, la semana de la accesibilidad en Madrid y Debagoiena.',
    sub: [{t: 'En julio, la Madrid\nAccessibility Week'}, {t: 'y Debagoiena.'}], por: 'Nombre del evento, como en su tarjeta.'},
  {start: 57.4, src: [46.83, 51.8], texto: 'En septiembre, la Comunitat Valenciana y el Camino Portugués, y congresos en Burgos y Roquetas de Mar.', voz: 'En septiembre, la Comunitat Valenciana y el Camino Portugués, y congresos en Burgos y Roquetas de Mar.',
    sub: [{t: 'En septiembre, Comunitat\nValenciana,'}, {t: 'Camino Portugués y congresos\nen Burgos y Roquetas.'}], por: 'Condensado.'},
  {start: 63.8, src: [52.34, 54.31], texto: 'En octubre, Castelldefels y Marbella,', voz: 'En octubre, Castelldefels y Marbella,',
    sub: [{t: 'En octubre, Castelldefels\ny Marbella,'}], por: 'Literal.'},
  {start: 67.2, src: [54.47, 59.52], texto: 'la Convención de Turespaña en Zaragoza, el TIS en Sevilla, FETUMI en Asturias y Nueva York.', voz: 'la Convención de Turespaña en Zaragoza, el Tis en Sevilla, Fetumi en Asturias y Nueva York.',
    sub: [{t: 'Convención de Turespaña\nen Zaragoza, TIS en Sevilla,'}, {t: 'FETUMI en Asturias\ny Nueva York.'}], por: 'Condensado.'},
  {start: 75.2, src: [59.88, 63.77], texto: 'Y en Perú, más de 60 recursos recibieron el distintivo TUR4all.', voz: 'Y en Perú, más de sesenta recursos recibieron el distintivo tur for ol.',
    sub: [{t: 'Y en Perú, más de\n60 recursos recibieron'}, {t: 'el distintivo TUR4all.'}], por: 'Literal.'},
  {start: 80.0, src: [64.37, 71.43], texto: 'En noviembre, Bizkaia, y en Bilbao celebramos nuestro V Congreso Internacional de Turismo Accesible y el primer TUR4all Connect.', voz: 'En noviembre, Bizkaia, y en Bilbao celebramos nuestro quinto Congreso Internacional de Turismo Accesible y el primer tur for ol Connect.',
    sub: [{t: 'En noviembre, Bizkaia,\ny en Bilbao,'}, {t: 'el V Congreso Internacional\nde Turismo Accesible'}, {t: 'y el primer TUR4all Connect.'}], por: 'Sin «celebramos nuestro».'},
  {start: 87.3, src: [71.86, 75.29], texto: 'Además, INTUR en Valladolid y la WTM en Londres.', voz: 'Además, Intur en Valladolid y la uve doble te eme en Londres.',
    sub: [{t: 'INTUR en Valladolid\ny la WTM en Londres.'}], por: 'Sin «Además».'},
  {start: 91.1, src: [75.68, 77.81], texto: 'Y cerramos el año en Vera y en Chicago.', voz: 'Y cerramos el año en Vera y en Chicago.',
    sub: [{t: 'Y cerramos el año\nen Vera y en Chicago.'}], por: 'Literal.'},
  {start: 95.0, src: [78.28, 83.25], texto: 'Gracias a las entidades que nos han acompañado: juntas hacemos un turismo más accesible.', voz: 'Gracias a las entidades que nos han acompañado: juntas hacemos un turismo más accesible.',
    sub: [{t: 'Juntas hacemos un turismo\nmás accesible.', desde: 0.55}], por: 'El panel ya dice «Gracias por acompañarnos»; se subtitula solo lo nuevo.'},
  {start: 106.8, src: [83.9, 89.72], texto: '8 países, 29 paradas y 23 escalas. Próximo destino: 2027.', voz: 'Ocho países, veintinueve paradas y veintitrés escalas. Próximo destino: dos mil veintisiete.',
    sub: null, por: 'Las cifras y «Próximo destino: 2027» ya están en pantalla.'},
];

// Bloques con su tiempo en el vídeo
export const SUBTITULOS = LOCUCION.flatMap((l, k) => {
  if (!l.sub) return [];
  const dur = l.src[1] - l.src[0];
  const next = LOCUCION[k + 1]?.start ?? l.start + dur + 1;
  const total = l.sub.reduce((n, b) => n + b.t.length, 0);
  let acc = 0;
  const starts = l.sub.map((b) => {
    const s = b.desde ?? acc / total;
    acc += b.t.length;
    return l.start + s * dur;
  });
  return l.sub.map((b, i) => ({
    texto: b.t,
    start: Math.max(l.start - 0.05, starts[i] - 0.05),
    end: i < l.sub!.length - 1 ? starts[i + 1] - 0.05 : Math.min(l.start + dur + 0.45, next - 0.1),
  }));
});
