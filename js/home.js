/* =========================================================
   VELAURA - Ana Sayfa Scripti (home.js)
   - Giriş yapmış kullanıcıya "Welcome, [İsim]!" karşılama mesajı
   - Farklı tarzlarda dönen karşılama sloganları
   - 3 Dikey Kombin Kartı (Lookbook)
   - Öne Çıkan Ürünler (Featured Products)
   ========================================================= */

const STYLE_SLOGANS = [
  "Curated outfits that unite clothing, footwear & timepieces.",
  "Minimal effort, maximum presence — dress in your signature palette.",
  "From street-ready layers to midnight velvet classics.",
  "Every watch, shoe, and jacket styled to complete your look."
];

let sloganIndex = 0;

// Kullanıcı giriş yaptıysa kişiselleştirilmiş karşılama mesajını gösterir
function renderWelcomeMessage() {
  const pill = document.getElementById("welcome-pill");
  if (!pill) return;

  const user = getCurrentUser();
  if (user && user.name) {
    pill.textContent = `Welcome, ${user.name}! ✨ Ready to style your day?`;
  } else {
    pill.textContent = "Welcome to VELAURA · New Season 2026";
  }
}

// Karşılama sloganını belirli aralıklarla değiştirir
function startSloganRotator() {
  const sloganEl = document.getElementById("rotating-slogan");
  if (!sloganEl) return;

  sloganEl.textContent = STYLE_SLOGANS[0];
  setInterval(() => {
    sloganIndex = (sloganIndex + 1) % STYLE_SLOGANS.length;
    sloganEl.textContent = STYLE_SLOGANS[sloganIndex];
  }, 3800);
}

// 3 Dikey Yuvarlatılmış Kombin Kartını ekrana çizer
function renderOutfits() {
  const container = document.getElementById("outfits-grid");
  if (!container) return;

  container.innerHTML = OUTFITS.map(outfit => {
    // Kombinin içindeki 3 ürünü bul
    const items = outfit.productIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    const totalUSD = items.reduce((sum, p) => sum + p.priceUSD, 0);

    const piecesHTML = items
      .map(p => `<li>• <a href="product-detail.html?id=${p.id}" style="text-decoration:underline;">${p.name}</a></li>`)
      .join("");

    return `
      <article class="outfit-card">
        <div class="outfit-img-wrap">
          <img src="${outfit.image}" alt="${outfit.title} Outfit">
          <span class="outfit-tag">${outfit.tag}</span>
        </div>
        <div class="outfit-body">
          <h3>${outfit.title}</h3>
          <ul class="outfit-pieces">${piecesHTML}</ul>
          <div class="outfit-footer">
            <span class="outfit-price notranslate" translate="no">${formatPrice(totalUSD)}</span>
            <button class="btn btn-accent" style="padding:9px 16px; font-size:0.85rem;" onclick="addOutfitToCart('${outfit.id}')">
              + Add Outfit
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Öne Çıkan Ürünleri ekrana çizer
function renderFeaturedProducts() {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;

  const featured = PRODUCTS.filter(p => p.featured);
  grid.innerHTML = featured.map(createProductCardHTML).join("");
}

// Para birimi değişince ana sayfadaki tüm fiyatları güncelle
window.onCurrencyChanged = function () {
  renderOutfits();
  renderFeaturedProducts();
};

document.addEventListener("DOMContentLoaded", () => {
  renderWelcomeMessage();
  startSloganRotator();
  renderOutfits();
  renderFeaturedProducts();
});
