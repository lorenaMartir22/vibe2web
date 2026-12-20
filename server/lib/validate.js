import { HEADING_FONTS, BODY_FONTS, MOTION_PRESETS, COLOR_ROLES, findFont } from '../../shared/fonts.js';

const HEX = /^#[0-9a-f]{6}$/i;

export function normalizeHex(value) {
  if (typeof value !== 'string') return null;
  let v = value.trim();
  if (!v.startsWith('#')) v = `#${v}`;
  if (/^#[0-9a-f]{3}$/i.test(v)) v = `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}`;
  return HEX.test(v) ? v.toUpperCase() : null;
}

function cleanText(value, max) {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';
}

function pickFont(family, list, fallbackFamily) {
  const found = findFont(family);
  if (found && list.some((f) => f.family === found.family)) return found.family;
  return fallbackFamily;
}

/**
 * Comprueba la respuesta de la IA y la deja en un formato fiable.
 * Si falta un color o una fuente es inválida, lanza un error o usa un valor seguro.
 */
export function sanitizeTheme(raw, locks = {}) {
  if (!raw || typeof raw !== 'object') throw new Error('La IA no devolvió un objeto.');

  const colors = {};
  for (const role of COLOR_ROLES) {
    const locked = normalizeHex(locks.colors?.[role]);
    const hex = locked || normalizeHex(raw.colors?.[role]);
    if (!hex) throw new Error(`Falta el color "${role}".`);
    colors[role] = hex;
  }

  const fonts = {
    heading: pickFont(locks.fonts?.heading || raw.fonts?.heading, HEADING_FONTS, 'Bricolage Grotesque'),
    body: pickFont(locks.fonts?.body || raw.fonts?.body, BODY_FONTS, 'Inter')
  };

  const personality = Object.keys(MOTION_PRESETS).includes(raw.motion?.personality)
    ? raw.motion.personality
    : 'suave';
  const duration = Math.round(Math.min(900, Math.max(120, Number(raw.motion?.duration) || 300)));

  const radius = Math.round(Math.min(32, Math.max(0, Number(raw.radius) || 0)));

  const keywords = Array.isArray(raw.keywords)
    ? raw.keywords.map((k) => cleanText(k, 24)).filter(Boolean).slice(0, 5)
    : [];

  return {
    name: cleanText(raw.name, 40) || 'Sin nombre',
    description: cleanText(raw.description, 220),
    keywords,
    colors,
    fonts,
    radius,
    motion: {
      personality,
      duration,
      easing: MOTION_PRESETS[personality].easing,
      description: cleanText(raw.motion?.description, 160)
    }
  };
}

export function validateRequest(body) {
  const vibe = cleanText(body?.vibe, 400);
  if (vibe.length < 3) return { error: 'Describe el estilo con al menos unas palabras.' };

  const locks = { colors: {}, fonts: {} };
  for (const role of COLOR_ROLES) {
    const hex = normalizeHex(body?.locks?.colors?.[role]);
    if (hex) locks.colors[role] = hex;
  }
  for (const key of ['heading', 'body']) {
    const font = findFont(body?.locks?.fonts?.[key]);
    if (font) locks.fonts[key] = font.family;
  }
  return { vibe, locks };
}
