import { HEADING_FONTS, BODY_FONTS, MOTION_PRESETS } from '../../shared/fonts.js';

const describeFonts = (list) => list.map((f) => `${f.family} (${f.tags.join(', ')})`).join('; ');

export function buildPrompt(vibe, locks) {
  const lockedColors = Object.entries(locks.colors || {});
  const lockedFonts = Object.entries(locks.fonts || {});

  const lockText = [
    lockedColors.length
      ? `Colores bloqueados, mantenlos exactos y combina el resto con ellos: ${lockedColors.map(([k, v]) => `${k}=${v}`).join(', ')}.`
      : '',
    lockedFonts.length
      ? `Fuentes bloqueadas, mantenlas: ${lockedFonts.map(([k, v]) => `${k}=${v}`).join(', ')}.`
      : ''
  ]
    .filter(Boolean)
    .join('\n');

  return `Eres directora de arte de un estudio de diseño web. Traduce el "vibe" que describe la persona a una identidad visual para una web.

Vibe: """${vibe}"""
${lockText}

Reglas:
- Responde SOLO con JSON válido, sin texto adicional.
- Colores en hexadecimal de 6 cifras (#RRGGBB).
- "text" debe leerse muy bien sobre "background" y sobre "surface" (contraste mínimo 7:1).
- "muted" es texto secundario: contraste mínimo 4.5:1 sobre "background".
- "primary" es el color de botones y enlaces; "secondary" y "accent" lo acompañan sin competir.
- Decide si el estilo pide un fondo claro u oscuro según el vibe.
- Evita paletas genéricas: elige tonos concretos que cuenten el vibe.
- "heading" debe ser una de estas: ${describeFonts(HEADING_FONTS)}.
- "body" debe ser una de estas: ${describeFonts(BODY_FONTS)}.
- "personality" del movimiento debe ser una de: ${Object.keys(MOTION_PRESETS).join(', ')}.
- "duration" en milisegundos, entre 120 y 900.
- "radius" de las esquinas en píxeles, entre 0 y 32.
- Textos en español, breves y concretos.

Formato:
{
  "name": "nombre corto y evocador del estilo (máx. 3 palabras)",
  "description": "una o dos frases sobre la sensación que transmite",
  "keywords": ["3 a 5 palabras clave"],
  "colors": {
    "background": "#", "surface": "#", "text": "#", "muted": "#",
    "primary": "#", "secondary": "#", "accent": "#"
  },
  "fonts": { "heading": "", "body": "" },
  "radius": 0,
  "motion": { "personality": "", "duration": 0, "description": "cómo debe moverse la interfaz, en una frase" }
}`;
}
