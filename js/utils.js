// Lógica pura do carrinho (testável sem DOM). Preços vêm dos data-price do HTML,
// que são os valores já registados no repositório — nada é inventado aqui.
export const MAX_QTY = 999;

export function sanitizeCart(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const item of raw) {
    if (!item || typeof item.nome !== "string" || !item.nome.trim()) continue;
    const preco = Number(item.preco);
    const quantidade = Math.trunc(Number(item.quantidade));
    if (!Number.isFinite(preco) || preco < 0) continue;
    if (!Number.isFinite(quantidade) || quantidade < 1) continue;
    out.push({ nome: item.nome.trim(), preco, quantidade: Math.min(quantidade, MAX_QTY) });
  }
  return out;
}

export function parseStoredCart(text) {
  try { return sanitizeCart(JSON.parse(text)); } catch { return []; }
}

export function addItem(items, nome, preco) {
  const price = Number(preco);
  if (!nome || !Number.isFinite(price) || price < 0) return items;
  const found = items.find((i) => i.nome === nome);
  if (found) found.quantidade = Math.min(found.quantidade + 1, MAX_QTY);
  else items.push({ nome, preco: price, quantidade: 1 });
  return items;
}

export function setQuantity(items, nome, quantidade) {
  const q = Math.trunc(Number(quantidade));
  if (!Number.isFinite(q) || q < 1) return items.filter((i) => i.nome !== nome);
  const found = items.find((i) => i.nome === nome);
  if (found) found.quantidade = Math.min(q, MAX_QTY);
  return items;
}

export function removeItem(items, nome) {
  return items.filter((i) => i.nome !== nome);
}

export function cartTotal(items) {
  return items.reduce((sum, i) => sum + i.preco * i.quantidade, 0);
}

export function cartCount(items) {
  return items.reduce((sum, i) => sum + i.quantidade, 0);
}

export function formatBRL(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

export function orderSummary(items) {
  if (!items.length) return "";
  const lines = ["NOVO PEDIDO - VAL SALGADOS (versão demonstrativa)", ""];
  for (const i of items) lines.push(`• ${i.quantidade}x ${i.nome} - ${formatBRL(i.preco * i.quantidade)}`);
  lines.push("", `TOTAL: ${formatBRL(cartTotal(items))}`, "", "Preços por confirmar. Resumo gerado localmente; nenhum pedido foi enviado.");
  return lines.join("\n");
}

export function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
