import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { medir, perto, TRECHOS } from '../js/viagem.js';
import { CASAS } from '../js/pintura.js';

const { paradas, fim, manha } = medir();
test('cada parada tem casa desenhada, texto e lugar próprio na margem', () => {
  const casas = new Set(); let antes = 0;
  for (const p of paradas) { assert.equal(typeof CASAS[p.casa], 'function', p.casa); assert.ok(p.nome && p.texto); assert.ok(!casas.has(p.casa)); casas.add(p.casa); assert.ok(p.x - p.largura / 2 >= antes - 1e-9); antes = p.x + p.largura / 2; }
  assert.equal(antes, fim); assert.ok(manha > 0 && manha < fim); assert.equal(new Set(TRECHOS.map(t => t.id)).size, TRECHOS.length);
});
test('os endereços são https', () => { for (const p of paradas) for (const [t, u] of p.links ?? []) { assert.ok(t); assert.match(u, /^https:\/\//); } });
test('acha a parada mais próxima', () => { assert.equal(perto(paradas, -50).n, 0); assert.equal(perto(paradas, fim + 50).n, paradas.length - 1); assert.equal(perto(paradas, paradas[5].x + 9).n, 5); });
test('a página não aponta para arquivos que não existem', () => { const h = readFileSync(new URL('../index.html', import.meta.url), 'utf8'); for (const [, f] of h.matchAll(/(?:src|href)="((?!https?:|data:|#|\.\.?\/)[^"]+)"/g)) assert.ok(readFileSync(new URL('../' + f, import.meta.url)).length, f); });
