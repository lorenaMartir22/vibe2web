// Generador sin IA: se usa en la demo pública y cuando el servidor no responde.
// Lee palabras clave del vibe y construye una paleta armónica con HSL.
import { hslToHex } from './color.js';
import { HEADING_FONTS, BODY_FONTS, MOTION_PRESETS } from '../../../shared/fonts.js';

const RULES = [
  { words: ['otoñ', 'autumn', 'fall'], hue: 26, sat: 55, heading: 'Fraunces', body: 'Lora', motion: 'suave', name: 'Otoño' },
  { words: ['libr', 'lectur', 'book', 'novela'], hue: 30, sat: 40, heading: 'Fraunces', body: 'Lora', motion: 'suave', name: 'Lectura' },
  { words: ['café', 'cafe', 'coffee', 'panader', 'bakery'], hue: 24, sat: 42, heading: 'DM Serif Display', body: 'Karla', motion: 'suave', name: 'Café' },
  { words: ['retro', 'vintage', 'años 70', '70s'], hue: 36, sat: 60, heading: 'DM Serif Display', body: 'Work Sans', motion: 'juguetona', name: 'Retro' },
  { words: ['mar', 'océano', 'oceano', 'playa', 'ocean', 'beach', 'surf'], hue: 195, sat: 60, heading: 'Outfit', body: 'DM Sans', motion: 'suave', name: 'Marea' },
  { words: ['bosque', 'naturaleza', 'eco', 'planta', 'forest', 'green', 'verde'], hue: 135, sat: 35, heading: 'Fraunces', body: 'Work Sans', motion: 'suave', name: 'Bosque' },
  { words: ['fitness', 'deport', 'gym', 'sport', 'energ', 'running'], hue: 8, sat: 85, heading: 'Unbounded', body: 'Outfit', motion: 'enérgica', name: 'Pulso' },
  { words: ['minimal', 'limpi', 'clean', 'sobri'], sat: 12, heading: 'Space Grotesk', body: 'Inter', motion: 'mínima', radius: 4, name: 'Esencial' },
  { words: ['lujo', 'luxury', 'elegan', 'premium', 'joyer'], hue: 42, sat: 55, dark: true, heading: 'Cormorant Garamond', body: 'Manrope', motion: 'elegante', radius: 0, name: 'Gala' },
  { words: ['tech', 'tecnolog', 'startup', 'ia', 'ai', 'futur', 'cyber', 'saas'], hue: 255, sat: 70, dark: true, heading: 'Sora', body: 'IBM Plex Sans', motion: 'enérgica', name: 'Circuito' },
  { words: ['gaming', 'videojuego', 'gamer'], hue: 280, sat: 80, dark: true, heading: 'Unbounded', body: 'Inter', motion: 'enérgica', name: 'Arcade' },
  { words: ['niñ', 'kids', 'infantil', 'juguet', 'divertid', 'fun'], hue: 45, sat: 90, heading: 'Fredoka', body: 'Nunito', motion: 'juguetona', radius: 24, name: 'Recreo' },
  { words: ['rosa', 'romántic', 'romantic', 'boda', 'wedding', 'pink'], hue: 345, sat: 45, heading: 'Playfair Display', body: 'Crimson Pro', motion: 'elegante', name: 'Pétalo' },
  { words: ['salud', 'clínic', 'health', 'spa', 'bienestar', 'relax', 'calma', 'zen', 'yoga'], hue: 168, sat: 32, heading: 'Quicksand', body: 'Nunito', motion: 'suave', radius: 20, name: 'Calma' },
  { words: ['música', 'musica', 'music', 'festival', 'fiesta', 'party', 'club'], hue: 305, sat: 80, dark: true, heading: 'Syne', body: 'DM Sans', motion: 'enérgica', name: 'Escenario' },
  { words: ['noche', 'oscur', 'dark', 'night', 'noir'], dark: true, name: 'Nocturno' },
  { words: ['arte', 'art', 'galer', 'creativ', 'diseño'], hue: 12, sat: 65, heading: 'Syne', body: 'Karla', motion: 'juguetona', name: 'Taller' },
  { words: ['artesan', 'handmade', 'manual', 'cerámic'], hue: 20, sat: 35, heading: 'Caveat', body: 'Work Sans', motion: 'suave', name: 'Artesano' }
];

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

function rng(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = (list, r) => list[Math.floor(r() * list.length)];

// Una clave cuenta si una palabra del texto empieza por ella ("otoñ" → "otoñal").
// Las claves de 3 letras o menos tienen que ser la palabra entera ("ia", no "aire").
function matchesWord(words, key) {
  return words.some((w) => (key.length <= 3 ? w === key : w.startsWith(key)));
}

export function localGenerate(vibe, locks = {}, variation = 0) {
  const lower = vibe.toLowerCase();
  const words = lower.split(/[^\p{L}\d]+/u).filter(Boolean);
  const matches = RULES.filter((rule) =>
    rule.words.some((key) => (key.includes(' ') ? lower.includes(key) : matchesWord(words, key)))
  );
  const r = rng(hash(vibe) + variation * 7919);

  const get = (key) => matches.find((m) => m[key] !== undefined)?.[key];
  const hue = (get('hue') ?? Math.floor(r() * 360)) + (r() - 0.5) * 16;
  const sat = get('sat') ?? 35 + r() * 40;
  const dark = Boolean(get('dark'));
  // Secundario análogo (no compite) y acento complementario más contenido.
  const harmony = pick([22, -22, 35, -35], r);
  const accentShift = pick([150, 180, -150, 40], r);
  // La primera vez se usan las fuentes de la palabra clave; al regenerar, a veces se exploran otras.
  const useRuleFonts = variation <= 1 || r() < 0.5;

  const colors = dark
    ? {
        background: hslToHex(hue, Math.min(sat, 30) * 0.6, 8),
        surface: hslToHex(hue, Math.min(sat, 30) * 0.6, 13),
        text: hslToHex(hue, 15, 93),
        muted: hslToHex(hue, 10, 68),
        primary: hslToHex(hue, sat, 62),
        secondary: hslToHex(hue + harmony, sat * 0.7, 55),
        accent: hslToHex(hue + accentShift, Math.min(80, sat), 62)
      }
    : {
        background: hslToHex(hue, sat * 0.35, 96),
        surface: hslToHex(hue, sat * 0.25, 99),
        text: hslToHex(hue, 30, 12),
        muted: hslToHex(hue, 12, 38),
        primary: hslToHex(hue, sat, 38),
        secondary: hslToHex(hue + harmony, sat * 0.75, 48),
        accent: hslToHex(hue + accentShift, Math.min(70, sat * 0.85), 40)
      };

  for (const [role, hex] of Object.entries(locks.colors || {})) colors[role] = hex;

  const heading = locks.fonts?.heading || (useRuleFonts && get('heading')) || pick(HEADING_FONTS, r).family;
  const body = locks.fonts?.body || (useRuleFonts && get('body')) || pick(BODY_FONTS, r).family;
  const personality = get('motion') || pick(Object.keys(MOTION_PRESETS), r);
  const durations = { suave: 420, elegante: 600, enérgica: 260, juguetona: 380, mínima: 180 };

  const names = matches.map((m) => m.name).filter(Boolean);
  const name = names.length ? names.slice(0, 2).join(' y ') : 'Estilo propio';

  return {
    name,
    description: 'Generado en modo demo a partir de las palabras clave de tu descripción.',
    keywords: names.slice(0, 4),
    colors,
    fonts: { heading, body },
    radius: get('radius') ?? pick([0, 6, 10, 14, 18], r),
    motion: {
      personality,
      duration: durations[personality],
      easing: MOTION_PRESETS[personality].easing,
      description: ''
    }
  };
}
