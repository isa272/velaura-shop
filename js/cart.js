// Sepet sayfası işlemleri

function renderCartPage() {
  var listEl = document.getElementById("cart-items-list");
  var subtotalEl = document.getElementById("summary-subtotal");
  var shippingEl = document.getElementById("summary-shipping");
  var totalEl = document.getElementById("summary-total");
  if (!listEl) return;

  var cart = getCart();

  if (cart.length === 0) {
    listEl.innerHTML =
      '<div class="summary-card" style="text-align:center; padding:44px 20px;">' +
        '<h3 style="margin-bottom:10px;">Your cart is currently empty</h3>' +
        '<p style="color:var(--text-muted); margin-bottom:20px;">Explore our curated clothing, shoes, and watches.</p>' +
        '<a href="shop.html" class="btn btn-accent">Go to Shop</a>' +
      '</div>';

    if (subtotalEl) subtotalEl.textContent = formatPrice(0);
    if (shippingEl) shippingEl.textContent = formatPrice(0);
    if (totalEl) totalEl.textContent = formatPrice(0);
    return;
  }

  var subtotalUSD = 0;
  var html = "";

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var product = null;

    for (var j = 0; j < PRODUCTS.length; j++) {
      if (PRODUCTS[j].id === item.id) {
        product = PRODUCTS[j];
        break;
      }
    }

    if (!product) continue;

    var lineTotalUSD = product.priceUSD * item.qty;
    subtotalUSD = subtotalUSD + lineTotalUSD;

    html +=
      '<div class="cart-item">' +
        '<img src="' + product.image + '" alt="' + product.name + '">' +
        '<div>' +
          '<a href="product-detail.html?id=' + product.id + '" style="font-weight:700; font-size:1.02rem;">' + product.name + '</a>' +
          '<p style="color:var(--text-muted); font-size:0.88rem;">Unit: <span class="notranslate" translate="no">' + formatPrice(product.priceUSD) + '</span></p>' +
        '</div>' +
        '<div class="qty-controls">' +
          '<button onclick="changeQuantity(' + product.id + ', -1)" aria-label="Decrease">−</button>' +
          '<strong>' + item.qty + '</strong>' +
          '<button onclick="changeQuantity(' + product.id + ', 1)" aria-label="Increase">+</button>' +
        '</div>' +
        '<div style="text-align:right;">' +
          '<div class="notranslate" translate="no" style="font-weight:700; color:var(--accent); margin-bottom:6px;">' + formatPrice(lineTotalUSD) + '</div>' +
          '<button class="btn btn-outline" style="padding:5px 10px; font-size:0.78rem;" onclick="removeFromCart(' + product.id + ')">Remove</button>' +
        '</div>' +
      '</div>';
  }

  listEl.innerHTML = html;

  // 200 dolar üzeri ücretsiz kargo
  var shippingUSD = 12;
  if (subtotalUSD >= 200) {
    shippingUSD = 0;
  }
  var grandTotalUSD = subtotalUSD + shippingUSD;

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotalUSD);
  if (shippingEl) {
    if (shippingUSD === 0) {
      shippingEl.textContent = "Free";
    } else {
      shippingEl.textContent = formatPrice(shippingUSD);
    }
  }
  if (totalEl) totalEl.textContent = formatPrice(grandTotalUSD);
}

function changeQuantity(productId, delta) {
  var cart = getCart();
  var newCart = [];

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart[i].qty = cart[i].qty + delta;
      if (cart[i].qty > 0) {
        newCart.push(cart[i]);
      }
    } else {
      newCart.push(cart[i]);
    }
  }

  saveCart(newCart);
  renderCartPage();
}

function removeFromCart(productId) {
  var cart = getCart();
  var newCart = [];

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== productId) {
      newCart.push(cart[i]);
    }
  }

  saveCart(newCart);
  showToast("Item removed from cart.");
  renderCartPage();
}

function handleCheckout() {
  var cart = getCart();
  if (cart.length === 0) {
    showToast("Your cart is empty.");
    return;
  }

  var user = getCurrentUser();
  var name = "Guest";
  if (user) {
    name = user.name;
  }
  saveCart([]);
  renderCartPage();
  showToast("Thank you, " + name + "! Your demo order has been placed.");
}

window.onCurrencyChanged = renderCartPage;

document.addEventListener("DOMContentLoaded", renderCartPage);
