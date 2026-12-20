// Catálogo de Google Fonts permitidas.
// La IA solo puede elegir de esta lista, así nunca propone una fuente que no existe.
// Lo usan tanto el servidor (validación) como el cliente (modo demo y carga de fuentes).

export const HEADING_FONTS = [
  { family: 'Fraunces', fallback: 'serif', weights: '400;700', tags: ['cálida', 'editorial', 'libros', 'retro'] },
  { family: 'Playfair Display', fallback: 'serif', weights: '400;700', tags: ['elegante', 'romántica', 'moda'] },
  { family: 'DM Serif Display', fallback: 'serif', weights: '400', tags: ['retro', 'editorial', 'café'] },
  { family: 'Cormorant Garamond', fallback: 'serif', weights: '400;700', tags: ['lujo', 'boda', 'clásica'] },
  { family: 'Libre Baskerville', fallback: 'serif', weights: '400;700', tags: ['clásica', 'libros', 'seria'] },
  { family: 'Italiana', fallback: 'serif', weights: '400', tags: ['lujo', 'moda', 'fina'] },
  { family: 'Bricolage Grotesque', fallback: 'sans-serif', weights: '400;700', tags: ['moderna', 'creativa', 'cercana'] },
  { family: 'Space Grotesk', fallback: 'sans-serif', weights: '400;700', tags: ['tech', 'startup', 'moderna'] },
  { family: 'Syne', fallback: 'sans-serif', weights: '400;700', tags: ['arte', 'música', 'atrevida'] },
  { family: 'Unbounded', fallback: 'sans-serif', weights: '400;700', tags: ['energía', 'deporte', 'gaming'] },
  { family: 'Archivo Black', fallback: 'sans-serif', weights: '400', tags: ['impacto', 'deporte', 'urbana'] },
  { family: 'Outfit', fallback: 'sans-serif', weights: '400;700', tags: ['limpia', 'fitness', 'app'] },
  { family: 'Sora', fallback: 'sans-serif', weights: '400;700', tags: ['tech', 'futurista', 'ia'] },
  { family: 'Fredoka', fallback: 'sans-serif', weights: '400;700', tags: ['infantil', 'juguetona', 'divertida'] },
  { family: 'Baloo 2', fallback: 'sans-serif', weights: '400;700', tags: ['infantil', 'redonda', 'amable'] },
  { family: 'Quicksand', fallback: 'sans-serif', weights: '400;700', tags: ['calma', 'salud', 'suave'] },
  { family: 'Space Mono', fallback: 'monospace', weights: '400;700', tags: ['código', 'retro', 'tech'] },
  { family: 'Caveat', fallback: 'cursive', weights: '400;700', tags: ['manuscrita', 'artesanal', 'personal'] }
];

export const BODY_FONTS = [
  { family: 'Inter', fallback: 'sans-serif', weights: '400;700', tags: ['neutra', 'app', 'tech'] },
  { family: 'DM Sans', fallback: 'sans-serif', weights: '400;700', tags: ['limpia', 'moderna'] },
  { family: 'Work Sans', fallback: 'sans-serif', weights: '400;700', tags: ['cercana', 'versátil'] },
  { family: 'Source Sans 3', fallback: 'sans-serif', weights: '400;700', tags: ['legible', 'seria'] },
  { family: 'IBM Plex Sans', fallback: 'sans-serif', weights: '400;700', tags: ['tech', 'técnica'] },
  { family: 'Karla', fallback: 'sans-serif', weights: '400;700', tags: ['amable', 'creativa'] },
  { family: 'Manrope', fallback: 'sans-serif', weights: '400;700', tags: ['premium', 'moderna'] },
  { family: 'Nunito', fallback: 'sans-serif', weights: '400;700', tags: ['redonda', 'infantil', 'calma'] },
  { family: 'Libre Franklin', fallback: 'sans-serif', weights: '400;700', tags: ['periodística', 'directa'] },
  { family: 'Lora', fallback: 'serif', weights: '400;700', tags: ['libros', 'cálida', 'editorial'] },
  { family: 'Merriweather', fallback: 'serif', weights: '400;700', tags: ['lectura', 'clásica'] },
  { family: 'Crimson Pro', fallback: 'serif', weights: '400;700', tags: ['elegante', 'libros'] }
];

export const ALL_FONTS = [...HEADING_FONTS, ...BODY_FONTS];

export function findFont(family) {
  return ALL_FONTS.find((f) => f.family.toLowerCase() === String(family || '').toLowerCase()) || null;
}

// Personalidades de movimiento: la IA elige una y nosotros ponemos la curva,
// así nunca llega un "easing" inválido al CSS.
export const MOTION_PRESETS = {
  suave: { easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)', label: 'Suave' },
  elegante: { easing: 'cubic-bezier(0.65, 0, 0.35, 1)', label: 'Elegante' },
  enérgica: { easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', label: 'Enérgica' },
  juguetona: { easing: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)', label: 'Juguetona' },
  mínima: { easing: 'cubic-bezier(0.2, 0, 0, 1)', label: 'Mínima' }
};

export const COLOR_ROLES = ['background', 'surface', 'text', 'muted', 'primary', 'secondary', 'accent'];
