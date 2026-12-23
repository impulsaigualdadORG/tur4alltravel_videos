// Ruta TUR4all 2026 · locución de la toma 3 (23/12/2026). Dos versiones para elegir:
// - meses: public/ruta2026/audio/locucion_toma3_a.mp3
// - territorio: public/ruta2026/audio/locucion_toma3_b.mp3
// Frases, subtítulos y entradas de cada momento se generan con scripts/ruta2026_sincroniza.py
// a partir de scripts/ruta2026_guiones.py (sincro_meses.ts y sincro_territorio.ts).
// La toma 2 (orden por meses, 20 frases) queda como referencia en locucion_toma2.ts.
import * as MESES from './sincro_meses';
import * as TERRITORIO from './sincro_territorio';
import {VARIANTE} from './variante';

export const SINCRO = VARIANTE === 'territorio' ? TERRITORIO : MESES;
export const SUBTITULOS: {texto: string; start: number; end: number}[] = SINCRO.SUBTITULOS;
