import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contrast, ensureContrast, hexToHsl, hslToHex, bestOn } from './color.js';
import { localGenerate } from './localGenerator.js';

test('contraste de blanco sobre negro es 21', () => {
  assert.equal(Math.round(contrast('#FFFFFF', '#000000')), 21);
});

test('HSL ida y vuelta conserva el color', () => {
  const [h, s, l] = hexToHsl('#8C4A2F');
  assert.equal(hslToHex(h, s, l), '#8C4A2F');
});

test('ensureContrast alcanza el mínimo pedido', () => {
  const fixed = ensureContrast('#B0A090', '#F6EFE6', 4.5);
  assert.ok(contrast(fixed, '#F6EFE6') >= 4.5);
});

test('bestOn elige blanco sobre un color oscuro', () => {
  assert.equal(bestOn('#1E2328'), '#FFFFFF');
});

test('el generador local es determinista y respeta bloqueos', () => {
  const a = localGenerate('librería otoñal', {}, 0);
  const b = localGenerate('librería otoñal', {}, 0);
  assert.deepEqual(a, b);
  const locked = localGenerate('librería otoñal', { colors: { primary: '#123456' } }, 3);
  assert.equal(locked.colors.primary, '#123456');
  assert.equal(a.fonts.heading, 'Fraunces');
});

test('las palabras clave no coinciden dentro de otras palabras', () => {
  assert.equal(localGenerate('startup de ia futurista').name, 'Circuito');
  assert.notEqual(localGenerate('cafetería con aire retro').name.includes('Circuito'), true);
});
