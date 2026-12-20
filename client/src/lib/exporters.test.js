import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCss, toTailwind3, toTailwind4, toJson } from './exporters.js';
import { makeAccessible } from './theme.js';
import { localGenerate } from './localGenerator.js';

const theme = makeAccessible(localGenerate('cafetería retro', {}, 1));

test('el CSS incluye variables y la fuente de Google', () => {
  const css = toCss(theme);
  assert.match(css, /--color-primary: #[0-9A-F]{6};/);
  assert.match(css, /fonts\.googleapis\.com/);
});

test('Tailwind v4 usa @theme', () => {
  assert.match(toTailwind4(theme), /@theme \{/);
});

test('la config de Tailwind v3 es JSON válido dentro del export', () => {
  const src = toTailwind3(theme);
  const json = src.slice(src.indexOf('export default ') + 15, src.lastIndexOf('}') + 1);
  assert.equal(JSON.parse(json).theme.extend.colors.primary.DEFAULT, theme.colors.primary);
});

test('el JSON incluye los colores derivados', () => {
  assert.ok(JSON.parse(toJson(theme)).colors.onPrimary);
});
