import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mudarQtd, contar, subtotal, lerSalva, MAXIMO } from '../public/js/sacola.js';
import { validar } from '../public/js/validacao.js';
import { produtos, categorias } from '../public/js/loja.js';

test('sacola soma, separa tamanhos e remove', () => {
  const cat = [{ id: 'a', preco: 79.9, tamanhos: ['P', 'M'] }, { id: 'b', preco: 0.1 }];
  const p = { id: 'a', tamanho: 'P' }, m = { id: 'a', tamanho: 'M' }, b = { id: 'b', tamanho: '' };
  let s = mudarQtd(mudarQtd(mudarQtd([], p, 1), p, 1), m, 1);
  s = mudarQtd(s, b, 3);
  assert.equal(contar(s), 6);
  assert.equal(subtotal(s, cat), 240);
  assert.equal(mudarQtd(s, m, -1).length, 2);
  assert.equal(mudarQtd([], p, 500)[0].qtd, MAXIMO);
  assert.deepEqual(lerSalva(JSON.stringify(s), cat), s);
  assert.deepEqual(lerSalva('[{"id":"sumiu","tamanho":"","qtd":1},{"id":"a","tamanho":"","qtd":1},{"id":"b","tamanho":"","qtd":-1},null]', cat), []);
  assert.deepEqual(lerSalva(null, cat), []);
});

test('validação dos formulários', () => {
  assert.ok(validar('email', 'ana@'));
  assert.equal(validar('email', 'ana@exemplo.com'), '');
  assert.ok(validar('telefone', '12345'));
  assert.equal(validar('telefone', '(11) 90000-0000'), '');
  assert.ok(validar('novaSenha', 'curta'));
  assert.ok(validar('nome', '  '));
  assert.equal(validar('senha', 'abc'), '');
});

test('catálogo é consistente', () => {
  assert.equal(categorias.length, 4);
  assert.equal(new Set(produtos.map((p) => p.id)).size, produtos.length);
  for (const p of produtos) {
    assert.ok(p.preco > 0 && (!p.precoAnterior || p.precoAnterior > p.preco), p.id);
    assert.ok(categorias.some((c) => c.id === p.categoria), p.id);
    assert.ok(existsSync(new URL(`../public/${p.imagem}`, import.meta.url)), p.imagem);
  }
});
