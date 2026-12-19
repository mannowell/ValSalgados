import { addItem, cartCount, cartTotal, escapeHtml, formatBRL, orderSummary, parseStoredCart, removeItem, setQuantity } from "./utils.js";

const KEY = "carrinhoVal";
let items = parseStoredCart(localStorage.getItem(KEY));
const $ = (id) => document.getElementById(id);
const modal = $("carrinhoModal"), overlay = $("modalOverlay");

function save() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* armazenamento indisponível */ } }
function status(msg) { $("pedidoStatus").textContent = msg; }

function render() {
  document.querySelectorAll(".cart-count, #contadorCarrinho").forEach((el) => { el.textContent = cartCount(items); });
  const box = $("carrinhoItens");
  if (!items.length) {
    box.innerHTML = '<div style="text-align:center;padding:40px;color:#999"><p>Seu carrinho está vazio</p></div>';
    $("carrinhoTotal").textContent = formatBRL(0);
    return;
  }
  box.innerHTML = items.map((i) => `
    <div class="cart-item">
      <div class="item-details"><h4>${escapeHtml(i.nome)}</h4><p>${formatBRL(i.preco * i.quantidade)}</p></div>
      <div class="item-qty">
        <button class="qty-btn" data-action="decrease" data-nome="${escapeHtml(i.nome)}" aria-label="Diminuir ${escapeHtml(i.nome)}">-</button>
        <span>${i.quantidade}</span>
        <button class="qty-btn" data-action="increase" data-nome="${escapeHtml(i.nome)}" aria-label="Aumentar ${escapeHtml(i.nome)}">+</button>
      </div>
      <button class="close-modal remove-btn" data-nome="${escapeHtml(i.nome)}" aria-label="Remover ${escapeHtml(i.nome)}"><i class="fas fa-trash"></i></button>
    </div>`).join("");
  $("carrinhoTotal").textContent = formatBRL(cartTotal(items));
  box.querySelectorAll(".qty-btn").forEach((btn) => btn.addEventListener("click", () => {
    const item = items.find((i) => i.nome === btn.dataset.nome);
    if (!item) return;
    items = setQuantity(items, btn.dataset.nome, item.quantidade + (btn.dataset.action === "increase" ? 1 : -1));
    save(); render();
  }));
  box.querySelectorAll(".remove-btn").forEach((btn) => btn.addEventListener("click", () => {
    items = removeItem(items, btn.dataset.nome); save(); render();
  }));
}

function toast(msg) {
  const el = document.createElement("div");
  el.style.cssText = "position:fixed;bottom:120px;right:40px;background:var(--accent-gradient);color:black;padding:12px 24px;border-radius:12px;font-weight:700;z-index:3000";
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function openCart() { modal.classList.add("active"); overlay.classList.add("active"); document.body.style.overflow = "hidden"; }
function closeCart() { modal.classList.remove("active"); overlay.classList.remove("active"); document.body.style.overflow = "auto"; }

document.querySelectorAll(".btn-adicionar-carrinho").forEach((btn) => btn.addEventListener("click", () => {
  addItem(items, btn.dataset.name, btn.dataset.price);
  save(); render(); toast(`${btn.dataset.name} adicionado!`);
}));
$("abrirCarrinho").addEventListener("click", openCart);
$("headerCart").addEventListener("click", openCart);
$("fecharCarrinho").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });
$("limparCarrinho").addEventListener("click", () => {
  if (!items.length || confirm("Limpar seu carrinho?")) { items = []; save(); render(); status(""); }
});
$("copiarPedido").addEventListener("click", async () => {
  const text = orderSummary(items);
  if (!text) { status("O carrinho está vazio."); return; }
  try {
    await navigator.clipboard.writeText(text);
    status("Resumo copiado. Nenhum pedido foi enviado — contactos ainda por confirmar.");
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    const ok = document.execCommand && document.execCommand("copy");
    ta.remove();
    status(ok ? "Resumo copiado. Nenhum pedido foi enviado." : "Não foi possível copiar automaticamente neste navegador.");
  }
});

$("menuToggle").addEventListener("click", function () {
  this.classList.toggle("active");
  this.setAttribute("aria-expanded", this.classList.contains("active"));
  $("navMenu").classList.toggle("active");
});
document.querySelectorAll(".nav-menu a").forEach((link) => link.addEventListener("click", () => {
  $("menuToggle").classList.remove("active"); $("navMenu").classList.remove("active");
}));
window.addEventListener("scroll", () => $("header").classList.toggle("scrolled", window.scrollY > 50));

render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
