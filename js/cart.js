/* =========================================================
   VELAURA - Alışveriş Sepeti Scripti (cart.js)
   - localStorage'daki sepet ürünlerini listeler
   - Adet artırma/azaltma ve ürün silme
   - Dinamik alt toplam, kargo ve genel toplam hesabı
   ========================================================= */

function renderCartPage() {
  const listEl = document.getElementById("cart-items-list");
  const subtotalEl = document.getElementById("summary-subtotal");
  const shippingEl = document.getElementById("summary-shipping");
  const totalEl = document.getElementById("summary-total");
  if (!listEl) return;

  const cart = getCart();

  if (cart.length === 0) {
    listEl.innerHTML = `
      <div class="summary-card" style="text-align:center; padding:44px 20px;">
        <h3 style="margin-bottom:10px;">Your cart is currently empty</h3>
        <p style="color:var(--text-muted); margin-bottom:20px;">Explore our curated clothing, shoes, and watches.</p>
        <a href="shop.html" class="btn btn-accent">Go to Shop</a>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = formatPrice(0);
    if (shippingEl) shippingEl.textContent = formatPrice(0);
    if (totalEl) totalEl.textContent = formatPrice(0);
    return;
  }

  let subtotalUSD = 0;

  listEl.innerHTML = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (!product) return "";

    const lineTotalUSD = product.priceUSD * item.qty;
    subtotalUSD += lineTotalUSD;

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <a href="product-detail.html?id=${product.id}" style="font-weight:700; font-size:1.02rem;">${product.name}</a>
          <p style="color:var(--text-muted); font-size:0.88rem;">Unit: <span class="notranslate" translate="no">${formatPrice(product.priceUSD)}</span></p>
        </div>
        <div class="qty-controls">
          <button onclick="changeQuantity(${product.id}, -1)" aria-label="Decrease">−</button>
          <strong>${item.qty}</strong>
          <button onclick="changeQuantity(${product.id}, 1)" aria-label="Increase">+</button>
        </div>
        <div style="text-align:right;">
          <div class="notranslate" translate="no" style="font-weight:700; color:var(--accent); margin-bottom:6px;">${formatPrice(lineTotalUSD)}</div>
          <button class="btn btn-outline" style="padding:5px 10px; font-size:0.78rem;" onclick="removeFromCart(${product.id})">Remove</button>
        </div>
      </div>
    `;
  }).join("");

  // 200$ üzeri ücretsiz kargo
  const shippingUSD = subtotalUSD >= 200 ? 0 : 12;
  const grandTotalUSD = subtotalUSD + shippingUSD;

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotalUSD);
  if (shippingEl) shippingEl.textContent = shippingUSD === 0 ? "Free" : formatPrice(shippingUSD);
  if (totalEl) totalEl.textContent = formatPrice(grandTotalUSD);
}

function changeQuantity(productId, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  saveCart(cart);
  renderCartPage();
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
  showToast("Item removed from cart.");
  renderCartPage();
}

function handleCheckout() {
  const cart = getCart();
  if (cart.length === 0) {
    showToast("Your cart is empty.");
    return;
  }
  const user = getCurrentUser();
  const name = user ? user.name : "Guest";
  saveCart([]);
  renderCartPage();
  showToast(`Thank you, ${name}! Your demo order has been placed.`);
}

window.onCurrencyChanged = renderCartPage;

document.addEventListener("DOMContentLoaded", renderCartPage);
