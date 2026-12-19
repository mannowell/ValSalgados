import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { addItem, cartCount, cartTotal, escapeHtml, formatBRL, orderSummary, parseStoredCart, removeItem, setQuantity } from "../js/utils.js";

test("adiciona, acumula e totaliza com os preços do repositório", () => {
  const items = [];
  addItem(items, "Coxinha de Frango", "5");
  addItem(items, "Coxinha de Frango", 5);
  addItem(items, "Kit Festa 1 Cento - Promoção", 50);
  assert.equal(cartCount(items), 3);
  assert.equal(cartTotal(items), 60);
  assert.match(formatBRL(60), /60,00/);
});

test("quantidade, remoção e entradas inválidas", () => {
  let items = [{ nome: "Quibe de Carne", preco: 5, quantidade: 2 }];
  items = setQuantity(items, "Quibe de Carne", 1);
  assert.equal(items[0].quantidade, 1);
  items = setQuantity(items, "Quibe de Carne", 0);
  assert.equal(items.length, 0);
  addItem(items, "X", "não-é-número");
  addItem(items, "", 5);
  assert.equal(items.length, 0);
  items = removeItem([{ nome: "A", preco: 5, quantidade: 1 }], "A");
  assert.equal(items.length, 0);
});

test("localStorage corrompido não parte o carrinho", () => {
  assert.deepEqual(parseStoredCart("{oops"), []);
  assert.deepEqual(parseStoredCart(null), []);
  assert.deepEqual(parseStoredCart('[{"nome":"A","preco":5,"quantidade":2},{"nome":"","preco":-1,"quantidade":0}]'),
    [{ nome: "A", preco: 5, quantidade: 2 }]);
});

test("resumo é honesto: demo, preços por confirmar, nada enviado", () => {
  const text = orderSummary([{ nome: "Bolinha de Queijo", preco: 5, quantidade: 2 }]);
  assert.match(text, /2x Bolinha de Queijo/);
  assert.match(text, /10,00/);
  assert.match(text, /por confirmar/i);
  assert.match(text, /nenhum pedido foi enviado/i);
  assert.equal(orderSummary([]), "");
});

test("escapeHtml neutraliza markup", () => {
  assert.equal(escapeHtml('<img src=x onerror="1">'), "&lt;img src=x onerror=&quot;1&quot;&gt;");
});

test("HTML sem contactos antigos, sem hotlinks e com preços só do repo", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  for (const banned of ["wa.me", "vallanches.com", "google.com/maps", "base64", "wixstatic", "estadao", "unpkg.com/aos"]) {
    assert.ok(!html.includes(banned), `não devia conter ${banned}`);
  }
  assert.match(html, /Versão demonstrativa/);
  assert.match(html, /R\$ 5,00/);
  assert.match(html, /50,00/);
  assert.match(html, /manifest\.webmanifest/);
  assert.match(html, /Copiar resumo do pedido/);
});
