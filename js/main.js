/* =========================================================
   VELAURA - Ortak Site İşlevleri (main.js)
   Tüm sayfalarda ortak çalışır:
   - Sol açılır-kapanır menü (Drawer)
   - Dark / Light Tema geçişi
   - Sepet (Cart) ekleme & sayaç güncelleme (localStorage)
   - Favoriler (Wishlist) ekleme/çıkarma (localStorage)
   - Yıldızlı ürün puanlarını okuma
   - Toast bildirim mesajı
   ========================================================= */

// --- 1. SEPET İŞLEMLERİ (localStorage) ---
function getCart() {
  return JSON.parse(localStorage.getItem("velaura_cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("velaura_cart", JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({ id: productId, qty: quantity });
  }

  saveCart(cart);
  const product = PRODUCTS.find(p => p.id === productId);
  if (product) {
    showToast(`Added "${product.name}" to your cart.`);
  }
}

// Bir kombinin içindeki 3 ürünü birden sepete ekler
function addOutfitToCart(outfitId) {
  const outfit = OUTFITS.find(o => o.id === outfitId);
  if (!outfit) return;

  const cart = getCart();
  outfit.productIds.forEach(pid => {
    const existing = cart.find(item => item.id === pid);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: pid, qty: 1 });
    }
  });

  saveCart(cart);
  showToast(`Complete "${outfit.title}" outfit (3 items) added to cart!`);
}

function updateCartBadge() {
  const cart = getCart();
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-badge").forEach(el => {
    el.textContent = totalCount;
  });
}

// --- 2. FAVORİLER / WISHLIST (localStorage) ---
function getWishlist() {
  return JSON.parse(localStorage.getItem("velaura_wishlist") || "[]");
}

function toggleWishlist(productId) {
  let list = getWishlist();
  if (list.includes(productId)) {
    list = list.filter(id => id !== productId);
    showToast("Removed from Wishlist.");
  } else {
    list.push(productId);
    showToast("Saved to Wishlist!");
  }
  localStorage.setItem("velaura_wishlist", JSON.stringify(list));
  updateWishlistUI();
}

function updateWishlistUI() {
  const list = getWishlist();
  document.querySelectorAll(".wishlist-btn").forEach(btn => {
    const pid = Number(btn.dataset.id);
    const active = list.includes(pid);
    btn.classList.toggle("active", active);
    btn.textContent = active ? "♥" : "♡";
  });
  document.querySelectorAll(".wishlist-count").forEach(el => {
    el.textContent = list.length;
  });
}

// --- 3. YILDIZ PUANLAMA YARDIMCISI ---
function getProductRating(product) {
  const saved = JSON.parse(localStorage.getItem("velaura_ratings") || "{}");
  return saved[product.id] ? Number(saved[product.id]) : product.rating;
}

function renderStars(score) {
  const rounded = Math.round(score);
  return "★".repeat(rounded) + "☆".repeat(5 - rounded);
}

// --- 4. ORTAK ÜRÜN KARTI OLUŞTURUCU ---
function createProductCardHTML(product) {
  const wishlist = getWishlist();
  const isFav = wishlist.includes(product.id);
  const rating = getProductRating(product);

  return `
    <article class="product-card">
      <div class="product-img-box">
        <a href="product-detail.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
        <span class="category-badge">${product.category}</span>
        <button class="wishlist-btn ${isFav ? "active" : ""}" data-id="${product.id}" onclick="toggleWishlist(${product.id})" aria-label="Toggle Wishlist">
          ${isFav ? "♥" : "♡"}
        </button>
      </div>
      <div class="product-info">
        <a href="product-detail.html?id=${product.id}" class="product-name">${product.name}</a>
        <div class="product-rating">${renderStars(rating)} <span>(${rating.toFixed(1)})</span></div>
        <div class="product-bottom">
          <span class="product-price notranslate" translate="no">${formatPrice(product.priceUSD)}</span>
          <button class="btn btn-accent" style="padding:8px 14px; font-size:0.85rem;" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

// --- 5. SOL AÇILIR KAPANIR MENÜ (DRAWER) ---
function initDrawer() {
  const openBtn = document.getElementById("open-drawer-btn");
  const closeBtn = document.getElementById("close-drawer-btn");
  const drawer = document.getElementById("side-drawer");
  const overlay = document.getElementById("drawer-overlay");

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

  // Kıyafet (Clothing) alt menüsünü açıp kapatan akordeon
  document.querySelectorAll(".accordion-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const sublist = document.getElementById(targetId);
      if (sublist) {
        sublist.classList.toggle("open");
        btn.classList.toggle("open");
      }
    });
  });
}

// --- 6. DARK / LIGHT TEMA GEÇİŞİ ---
function initTheme() {
  const savedTheme = localStorage.getItem("velaura_theme") || "light";
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }
  updateThemeButtons();

  document.querySelectorAll(".theme-toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      localStorage.setItem("velaura_theme", isDark ? "dark" : "light");
      updateThemeButtons();
    });
  });
}

function updateThemeButtons() {
  const isDark = document.body.classList.contains("dark-mode");
  document.querySelectorAll(".theme-toggle-btn").forEach(btn => {
    // Navbar'daki güneş/ay anahtarı sadece CSS ile aktif ikonu gösterir
    if (btn.classList.contains("theme-switch")) return;
    btn.textContent = isDark ? "Switch to Light Mode ☀" : "Switch to Dark Mode ☾";
  });
}

// --- 7. NAVBAR KULLANICI DURUMU & PARA BİRİMİ ---
function initNavbarState() {
  // Giriş yapılmışsa Login linkini kullanıcı adına çevir
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  const authLink = document.getElementById("nav-auth-link");
  if (authLink && user) {
    const firstName = user.name.split(" ")[0];
    authLink.textContent = `Account (${firstName})`;
  }

  // Para birimi seçicisini bağla
  const currencySelect = document.getElementById("currency-select");
  if (currencySelect) {
    currencySelect.value = getCurrentCurrency();
    currencySelect.addEventListener("change", (e) => {
      setCurrentCurrency(e.target.value);
    });
  }
}

// --- 8. TOAST BİLDİRİMİ ---
function showToast(message) {
  let toast = document.getElementById("velaura-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "velaura-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// Sayfa yüklendiğinde tüm ortak sistemleri başlat
document.addEventListener("DOMContentLoaded", () => {
  initDrawer();
  initTheme();
  initNavbarState();
  updateCartBadge();
  updateWishlistUI();
  fetchLiveExchangeRates();
});
