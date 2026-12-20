import { test } from 'node:test';
import assert from 'node:assert/strict';
import { suggestionsFor, appendIdea, STARTER_EXAMPLES } from './suggestions.js';

test('con la caja vacía muestra los ejemplos', () => {
  assert.deepEqual(suggestionsFor('').items, STARTER_EXAMPLES);
});

test('detecta la palabra clave y propone matices de ese sector', () => {
  const r = suggestionsFor('una cafetería en Granada');
  assert.equal(r.mode, 'add');
  assert.ok(r.items.includes('de especialidad'));
});

test('no repite lo que ya está escrito', () => {
  const r = suggestionsFor('cafetería de especialidad');
  assert.ok(!r.items.includes('de especialidad'));
});

test('las claves cortas solo cuentan como palabra entera', () => {
  assert.equal(suggestionsFor('una tienda de aire libre').matched, false);
  assert.equal(suggestionsFor('startup de ia').matched, true);
});

test('añade el matiz con una coma', () => {
  assert.equal(appendIdea('cafetería, ', 'de especialidad'), 'cafetería, de especialidad');
});
