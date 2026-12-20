import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeTheme, validateRequest, normalizeHex } from '../lib/validate.js';
import { parseJson } from '../lib/gemini.js';

const base = {
  name: 'Tarde de otoño',
  colors: {
    background: '#f6efe6', surface: '#fff', text: '#2a1d14', muted: '#6b5a4c',
    primary: '#8c4a2f', secondary: '#c9a227', accent: '#3f6b5c'
  },
  fonts: { heading: 'Fraunces', body: 'Lora' },
  radius: 12,
  motion: { personality: 'suave', duration: 400 }
};

test('normaliza hexadecimales cortos y en minúscula', () => {
  assert.equal(normalizeHex('fff'), '#FFFFFF');
  assert.equal(normalizeHex('#8c4a2f'), '#8C4A2F');
  assert.equal(normalizeHex('rojo'), null);
});

test('acepta un tema válido', () => {
  const t = sanitizeTheme(base);
  assert.equal(t.colors.surface, '#FFFFFF');
  assert.equal(t.fonts.heading, 'Fraunces');
  assert.match(t.motion.easing, /cubic-bezier/);
});

test('respeta los colores y fuentes bloqueados', () => {
  const t = sanitizeTheme(base, { colors: { primary: '#123456' }, fonts: { body: 'Inter' } });
  assert.equal(t.colors.primary, '#123456');
  assert.equal(t.fonts.body, 'Inter');
});

test('sustituye fuentes que no están en el catálogo', () => {
  const t = sanitizeTheme({ ...base, fonts: { heading: 'Comic Sans', body: 'Fraunces' } });
  assert.equal(t.fonts.heading, 'Bricolage Grotesque');
  assert.equal(t.fonts.body, 'Inter');
});

test('limita duración y radio a rangos seguros', () => {
  const t = sanitizeTheme({ ...base, radius: 200, motion: { personality: 'loca', duration: 5000 } });
  assert.equal(t.radius, 32);
  assert.equal(t.motion.duration, 900);
  assert.equal(t.motion.personality, 'suave');
});

test('falla si falta un color', () => {
  assert.throws(() => sanitizeTheme({ ...base, colors: { ...base.colors, text: 'nope' } }));
});

test('rechaza un vibe vacío', () => {
  assert.ok(validateRequest({ vibe: ' ' }).error);
  assert.equal(validateRequest({ vibe: 'café retro' }).vibe, 'café retro');
});

test('lee JSON envuelto en bloque de código', () => {
  assert.deepEqual(parseJson('```json\n{"a":1}\n```'), { a: 1 });
});
