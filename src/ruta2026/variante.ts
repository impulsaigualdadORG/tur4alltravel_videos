// Versión activa del reel «Nuestro viaje 2026» (23/12/2026: se preparan dos para elegir).
// - 'meses': recorrido por orden cronológico (toma 3 A).
// - 'territorio': España → Europa → América (toma 3 B).
// Para renderizar la otra, cambiar este valor (o usar scripts/ruta2026_variante.sh).
export type Variante = 'meses' | 'territorio';
export const VARIANTE: Variante = 'meses';
