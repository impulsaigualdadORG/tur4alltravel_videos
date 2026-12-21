// Ruta TUR4all 2026 · identidad y lienzo (v03)
// Colores del logotipo original aportado por Jesús (21/12/2026). El manual TUR4all da otros
// valores HTML (#D52B1E, #006D55, #7AB800, #00AFD8); se usan los del logo por indicación expresa.
//
// Accesibilidad (WCAG 2.2):
// - Texto pequeño: verde oscuro sobre blanco o blanco sobre verde oscuro (6,6:1).
// - Blanco sobre rojo (4:1) solo en texto grande y en negrita (≥ 30 px).
// - Parada y escala no se distinguen solo por el color: círculo frente a rombo y siempre con su palabra.
// - Pines y ruta sobre tierra gris claro con contraste ≥ 3:1.

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const C = {
  rojo: '#FF0000',
  blanco: '#FFFFFF',
  cian: '#00BDD6',
  verdeOscuro: '#00695D',
  verde: '#9BCA5E',
  lima: '#E4ED98',
  // Neutros de apoyo para el mapa (no son colores de marca)
  tierra: '#E4E6E8',
  tierraVisitada: '#C9EEF4',
  frontera: '#FFFFFF',
  mar: '#FFFFFF',
};

// Zona segura de Reels (la misma aprobada en IG10000)
export const SAFE = {left: 88, right: 992, top: 270, bottom: 1250, railX: 850, railY: 1152};

// Banda roja superior (cabecera)
export const BAND_H = 440;

// PROPUESTA pendiente de aprobación: Nunito (Google Fonts, OFL). El manual de 2023 indica Aptly.
export const FONT = 'Nunito, Arial, sans-serif';
