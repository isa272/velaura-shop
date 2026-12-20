/* =========================================================
   VELAURA - Ürün Detay Sayfası Scripti (product-detail.js)
   - URL'deki ?id= parametresine göre ürünü yükler
   - Etkileşimli yıldız puanlama (localStorage'a kaydeder)
   - Benzer ürünleri (Related Products) listeler
   ========================================================= */

let currentProduct = null;

function loadProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("id")) || 1;
  currentProduct = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];

  renderDetailView();
  renderRelatedProducts();
}

function renderDetailView() {
  const container = document.getElementById("detail-container");
  if (!container || !currentProduct) return;

  const rating = getProductRating(currentProduct);
  const isFav = getWishlist().includes(currentProduct.id);

  container.innerHTML = `
    <div class="detail-layout">
      <div class="detail-img-card">
        <img src="${currentProduct.image}" alt="${currentProduct.name}">
      </div>
      <div class="detail-meta">
        <span class="welcome-pill" style="margin-bottom:8px;">${currentProduct.category}</span>
        <h1>${currentProduct.name}</h1>
        <div class="product-rating" style="font-size:1.05rem;">
          ${renderStars(rating)} <span>(${rating.toFixed(1)} / 5.0)</span>
        </div>
        <div class="detail-price notranslate" translate="no">${formatPrice(currentProduct.priceUSD)}</div>
        <p class="detail-desc">${currentProduct.description}</p>

        <div class="detail-actions">
          <button class="btn btn-accent" onclick="addToCart(${currentProduct.id})">Add to Cart</button>
          <button class="btn btn-outline wishlist-btn-detail" onclick="handleDetailWishlist()">
            ${isFav ? "♥ Saved in Wishlist" : "♡ Add to Wishlist"}
          </button>
        </div>

        <!-- Bonus Özellik: Kullanıcı Yıldız Puanlama -->
        <div class="rate-box">
          <strong>Rate this product:</strong>
          <div class="star-picker" id="star-picker">
            ${[1, 2, 3, 4, 5].map(n => `
              <button class="star-btn ${n <= Math.round(rating) ? "filled" : ""}" onclick="rateProduct(${n})" aria-label="Rate ${n} stars">★</button>
            `).join("")}
          </div>
          <small style="color:var(--text-muted);">Your rating is saved locally in your browser.</small>
        </div>
      </div>
    </div>
  `;
}

function handleDetailWishlist() {
  toggleWishlist(currentProduct.id);
  renderDetailView();
}

function rateProduct(stars) {
  const saved = JSON.parse(localStorage.getItem("velaura_ratings") || "{}");
  saved[currentProduct.id] = stars;
  localStorage.setItem("velaura_ratings", JSON.stringify(saved));
  showToast(`Thanks! You rated this item ${stars} ★`);
  renderDetailView();
}

function renderRelatedProducts() {
  const grid = document.getElementById("related-grid");
  if (!grid || !currentProduct) return;

  // Aynı kategoriden diğer ürünleri veya farklı önerileri getir
  const sameCategory = PRODUCTS.filter(p => p.id !== currentProduct.id && p.category === currentProduct.category);
  const others = PRODUCTS.filter(p => p.id !== currentProduct.id && p.category !== currentProduct.category);
  const related = [...sameCategory, ...others].slice(0, 3);

  grid.innerHTML = related.map(createProductCardHTML).join("");
}

window.onCurrencyChanged = function () {
  renderDetailView();
  renderRelatedProducts();
};

document.addEventListener("DOMContentLoaded", loadProductDetail);
