// Ürün detay sayfası ve puanlama

var currentProduct = null;

function loadProductDetail() {
  var params = new URLSearchParams(window.location.search);
  var productId = Number(params.get("id"));
  if (!productId) {
    productId = 1;
  }

  currentProduct = PRODUCTS[0];
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id === productId) {
      currentProduct = PRODUCTS[i];
      break;
    }
  }

  renderDetailView();
  renderRelatedProducts();
}

function renderDetailView() {
  var container = document.getElementById("detail-container");
  if (!container || !currentProduct) return;

  var rating = getProductRating(currentProduct);
  var wishlist = getWishlist();
  var isFav = wishlist.indexOf(currentProduct.id) !== -1;

  var favText = "♡ Add to Wishlist";
  if (isFav) {
    favText = "♥ Saved in Wishlist";
  }

  var starsHTML = "";
  for (var n = 1; n <= 5; n++) {
    var filledClass = "";
    if (n <= Math.round(rating)) {
      filledClass = "filled";
    }
    starsHTML += '<button class="star-btn ' + filledClass + '" onclick="rateProduct(' + n + ')" aria-label="Rate ' + n + ' stars">★</button>';
  }

  container.innerHTML =
    '<div class="detail-layout">' +
      '<div class="detail-img-card">' +
        '<img src="' + currentProduct.image + '" alt="' + currentProduct.name + '">' +
      '</div>' +
      '<div class="detail-meta">' +
        '<span class="welcome-pill" style="margin-bottom:8px;">' + currentProduct.category + '</span>' +
        '<h1>' + currentProduct.name + '</h1>' +
        '<div class="product-rating" style="font-size:1.05rem;">' + renderStars(rating) + ' <span>(' + rating.toFixed(1) + ' / 5.0)</span></div>' +
        '<div class="detail-price notranslate" translate="no">' + formatPrice(currentProduct.priceUSD) + '</div>' +
        '<p class="detail-desc">' + currentProduct.description + '</p>' +
        '<div class="detail-actions">' +
          '<button class="btn btn-accent" onclick="addToCart(' + currentProduct.id + ')">Add to Cart</button>' +
          '<button class="btn btn-outline wishlist-btn-detail" onclick="handleDetailWishlist()">' + favText + '</button>' +
        '</div>' +
        '<div class="rate-box">' +
          '<strong>Rate this product:</strong>' +
          '<div class="star-picker" id="star-picker">' + starsHTML + '</div>' +
          '<small style="color:var(--text-muted);">Your rating is saved locally in your browser.</small>' +
        '</div>' +
      '</div>' +
    '</div>';
}

function handleDetailWishlist() {
  toggleWishlist(currentProduct.id);
  renderDetailView();
}

function rateProduct(stars) {
  var saved = JSON.parse(localStorage.getItem("velaura_ratings") || "{}");
  saved[currentProduct.id] = stars;
  localStorage.setItem("velaura_ratings", JSON.stringify(saved));
  showToast("Thanks! You rated this item " + stars + " ★");
  renderDetailView();
}

function renderRelatedProducts() {
  var grid = document.getElementById("related-grid");
  if (!grid || !currentProduct) return;

  var related = [];

  // Önce aynı kategoriden en fazla 3 ürün seç
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id !== currentProduct.id && PRODUCTS[i].category === currentProduct.category) {
      related.push(PRODUCTS[i]);
      if (related.length === 3) break;
    }
  }

  var html = "";
  for (var j = 0; j < related.length; j++) {
    html += createProductCardHTML(related[j]);
  }
  grid.innerHTML = html;
}

window.onCurrencyChanged = function () {
  renderDetailView();
  renderRelatedProducts();
};

document.addEventListener("DOMContentLoaded", loadProductDetail);
