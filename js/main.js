// Ortak site işlevleri (sepet, favoriler, menü, tema)

var toastTimer = null;

// Sepet i̇şlemleri̇
function getCart() {
  var data = localStorage.getItem("velaura_cart");
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

function saveCart(cart) {
  localStorage.setItem("velaura_cart", JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, quantity) {
  if (!quantity) {
    quantity = 1;
  }

  var cart = getCart();
  var found = false;

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart[i].qty = cart[i].qty + quantity;
      found = true;
      break;
    }
  }

  if (!found) {
    cart.push({ id: productId, qty: quantity });
  }

  saveCart(cart);

  for (var j = 0; j < PRODUCTS.length; j++) {
    if (PRODUCTS[j].id === productId) {
      showToast('Added "' + PRODUCTS[j].name + '" to your cart.');
      break;
    }
  }
}

// Kombinin içindeki 3 ürünü birden sepete ekle
function addOutfitToCart(outfitId) {
  var outfit = null;
  for (var i = 0; i < OUTFITS.length; i++) {
    if (OUTFITS[i].id === outfitId) {
      outfit = OUTFITS[i];
      break;
    }
  }
  if (!outfit) return;

  var cart = getCart();

  for (var j = 0; j < outfit.productIds.length; j++) {
    var pid = outfit.productIds[j];
    var exists = false;

    for (var k = 0; k < cart.length; k++) {
      if (cart[k].id === pid) {
        cart[k].qty = cart[k].qty + 1;
        exists = true;
        break;
      }
    }

    if (!exists) {
      cart.push({ id: pid, qty: 1 });
    }
  }

  saveCart(cart);
  showToast('Complete "' + outfit.title + '" outfit (3 items) added to cart!');
}

function updateCartBadge() {
  var cart = getCart();
  var totalCount = 0;
  for (var i = 0; i < cart.length; i++) {
    totalCount = totalCount + cart[i].qty;
  }

  var badges = document.querySelectorAll(".cart-badge");
  for (var j = 0; j < badges.length; j++) {
    badges[j].textContent = totalCount;
  }
}

// Favori̇ler / wishlist
function getWishlist() {
  var data = localStorage.getItem("velaura_wishlist");
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

function toggleWishlist(productId) {
  var list = getWishlist();
  var index = list.indexOf(productId);

  if (index !== -1) {
    list.splice(index, 1);
    showToast("Removed from Wishlist.");
  } else {
    list.push(productId);
    showToast("Saved to Wishlist!");
  }

  localStorage.setItem("velaura_wishlist", JSON.stringify(list));
  updateWishlistUI();
}

function updateWishlistUI() {
  var list = getWishlist();

  var btns = document.querySelectorAll(".wishlist-btn");
  for (var i = 0; i < btns.length; i++) {
    var pid = Number(btns[i].getAttribute("data-id"));
    var active = list.indexOf(pid) !== -1;
    if (active) {
      btns[i].classList.add("active");
      btns[i].textContent = "♥";
    } else {
      btns[i].classList.remove("active");
      btns[i].textContent = "♡";
    }
  }

  var counters = document.querySelectorAll(".wishlist-count");
  for (var j = 0; j < counters.length; j++) {
    counters[j].textContent = list.length;
  }
}

// Yildiz puanlama
function getProductRating(product) {
  var saved = JSON.parse(localStorage.getItem("velaura_ratings") || "{}");
  if (saved[product.id]) {
    return Number(saved[product.id]);
  }
  return product.rating;
}

function renderStars(score) {
  var rounded = Math.round(score);
  var stars = "";
  for (var i = 1; i <= 5; i++) {
    if (i <= rounded) {
      stars += "★";
    } else {
      stars += "☆";
    }
  }
  return stars;
}

// Ortak ürün karti html oluşturucu
function createProductCardHTML(product) {
  var wishlist = getWishlist();
  var isFav = wishlist.indexOf(product.id) !== -1;
  var rating = getProductRating(product);
  var activeClass = "";
  var heartIcon = "♡";
  if (isFav) {
    activeClass = "active";
    heartIcon = "♥";
  }

  return (
    '<article class="product-card">' +
      '<div class="product-img-box">' +
        '<a href="product-detail.html?id=' + product.id + '">' +
          '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">' +
        '</a>' +
        '<span class="category-badge">' + product.category + '</span>' +
        '<button class="wishlist-btn ' + activeClass + '" data-id="' + product.id + '" onclick="toggleWishlist(' + product.id + ')" aria-label="Toggle Wishlist">' + heartIcon + '</button>' +
      '</div>' +
      '<div class="product-info">' +
        '<a href="product-detail.html?id=' + product.id + '" class="product-name">' + product.name + '</a>' +
        '<div class="product-rating">' + renderStars(rating) + ' <span>(' + rating.toFixed(1) + ')</span></div>' +
        '<div class="product-bottom">' +
          '<span class="product-price notranslate" translate="no">' + formatPrice(product.priceUSD) + '</span>' +
          '<button class="btn btn-accent" style="padding:8px 14px; font-size:0.85rem;" onclick="addToCart(' + product.id + ')">Add to Cart</button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

// Sol açilir menü
function initDrawer() {
  var openBtn = document.getElementById("open-drawer-btn");
  var closeBtn = document.getElementById("close-drawer-btn");
  var drawer = document.getElementById("side-drawer");
  var overlay = document.getElementById("drawer-overlay");

  if (!drawer || !overlay) return;

  function openDrawer() {
    drawer.classList.add("open");
    overlay.classList.add("open");
  }

  function closeDrawer() {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
  }

  if (openBtn) openBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);

  // Clothing alt menüsü (Jackets / Shirts / Dresses)
  var accBtns = document.querySelectorAll(".accordion-btn");
  for (var i = 0; i < accBtns.length; i++) {
    accBtns[i].addEventListener("click", function () {
      var targetId = this.getAttribute("data-target");
      var sublist = document.getElementById(targetId);
      if (sublist) {
        sublist.classList.toggle("open");
        this.classList.toggle("open");
      }
    });
  }
}

// Dark / light tema
function initTheme() {
  var savedTheme = localStorage.getItem("velaura_theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }
  updateThemeButtons();

  var themeBtns = document.querySelectorAll(".theme-toggle-btn");
  for (var i = 0; i < themeBtns.length; i++) {
    themeBtns[i].addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      var isDark = document.body.classList.contains("dark-mode");
      if (isDark) {
        localStorage.setItem("velaura_theme", "dark");
      } else {
        localStorage.setItem("velaura_theme", "light");
      }
      updateThemeButtons();
    });
  }
}

function updateThemeButtons() {
  var isDark = document.body.classList.contains("dark-mode");
  var themeBtns = document.querySelectorAll(".theme-toggle-btn");
  for (var i = 0; i < themeBtns.length; i++) {
    if (themeBtns[i].classList.contains("theme-switch")) {
      continue;
    }
    if (isDark) {
      themeBtns[i].textContent = "Switch to Light Mode ☀";
    } else {
      themeBtns[i].textContent = "Switch to Dark Mode ☾";
    }
  }
}

// Navbar kullanici durumu & para bi̇ri̇mi̇
function initNavbarState() {
  var user = null;
  if (typeof getCurrentUser === "function") {
    user = getCurrentUser();
  }

  var authLink = document.getElementById("nav-auth-link");
  if (authLink && user) {
    var firstName = user.name.split(" ")[0];
    authLink.textContent = "Account (" + firstName + ")";
  }

  var currencySelect = document.getElementById("currency-select");
  if (currencySelect) {
    currencySelect.value = getCurrentCurrency();
    currencySelect.addEventListener("change", function (e) {
      setCurrentCurrency(e.target.value);
    });
  }
}

// Toast bi̇ldi̇ri̇mi̇
function showToast(message) {
  var toast = document.getElementById("velaura-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "velaura-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2600);
}

// Sayfa yüklenince başlat
document.addEventListener("DOMContentLoaded", function () {
  initDrawer();
  initTheme();
  initNavbarState();
  updateCartBadge();
  updateWishlistUI();
  fetchLiveExchangeRates();
});
