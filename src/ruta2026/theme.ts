// Ruta TUR4all 2026 · identidad y lienzo
// PROPUESTA: colores tomados del logotipo original aportado por Jesús (21/12/2026).
// El manual TUR4all da otros valores HTML (#D52B1E, #006D55, #7AB800, #00AFD8); se usan los del logo por indicación expresa.

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const C = {
  rojo: '#FF0000', // dominante
  blanco: '#FFFFFF', // dominante
  cian: '#00BDD6',
  verdeOscuro: '#00695D', // texto pequeño: blanco sobre este verde (6,6:1)
  verde: '#9BCA5E',
  lima: '#E4ED98',
};

// Zona segura de Reels (la misma aprobada en IG10000): texto y logotipos dentro de esta caja.
export const SAFE = {left: 88, right: 992, top: 270, bottom: 1250, railX: 850, railY: 1152};

// PROPUESTA pendiente de aprobación: Nunito (Google Fonts, licencia OFL) por parecerse a la rotulación del logo.
export const FONT = 'Nunito, Arial, sans-serif';
