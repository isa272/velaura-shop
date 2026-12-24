// Ana sayfa kombinler ve öne çıkan ürünler

var STYLE_SLOGANS = [
  "Curated outfits that unite clothing, footwear & timepieces.",
  "Minimal effort, maximum presence — dress in your signature palette.",
  "From street-ready layers to midnight velvet classics.",
  "Every watch, shoe, and jacket styled to complete your look."
];

var sloganIndex = 0;

// Giriş yapan kullanıcıya özel karşılama yazısı
function renderWelcomeMessage() {
  var pill = document.getElementById("welcome-pill");
  if (!pill) return;

  var user = getCurrentUser();
  if (user && user.name) {
    pill.textContent = "Welcome, " + user.name + "! ✨ Ready to style your day?";
  } else {
    pill.textContent = "Welcome to VELAURA · New Season 2026";
  }
}

// Sloganı her 3.8 saniyede bir sıradakiyle değiştir
function startSloganRotator() {
  var sloganEl = document.getElementById("rotating-slogan");
  if (!sloganEl) return;

  sloganEl.textContent = STYLE_SLOGANS[0];
  setInterval(function () {
    sloganIndex = sloganIndex + 1;
    if (sloganIndex >= STYLE_SLOGANS.length) {
      sloganIndex = 0;
    }
    sloganEl.textContent = STYLE_SLOGANS[sloganIndex];
  }, 3800);
}

// ID'ye göre ürün bulma yardımcısı
function findProductById(id) {
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id === id) {
      return PRODUCTS[i];
    }
  }
  return null;
}

// 3 Dikey Kombin Kartını ekrana yazdır
function renderOutfits() {
  var container = document.getElementById("outfits-grid");
  if (!container) return;

  var html = "";

  for (var i = 0; i < OUTFITS.length; i++) {
    var outfit = OUTFITS[i];
    var totalUSD = 0;
    var piecesHTML = "";

    for (var j = 0; j < outfit.productIds.length; j++) {
      var product = findProductById(outfit.productIds[j]);
      if (product) {
        totalUSD = totalUSD + product.priceUSD;
        piecesHTML +=
          '<li>• <a href="product-detail.html?id=' + product.id + '" style="text-decoration:underline;">' +
          product.name +
          '</a></li>';
      }
    }

    html +=
      '<article class="outfit-card">' +
        '<div class="outfit-img-wrap">' +
          '<img src="' + outfit.image + '" alt="' + outfit.title + ' Outfit">' +
          '<span class="outfit-tag">' + outfit.tag + '</span>' +
        '</div>' +
        '<div class="outfit-body">' +
          '<h3>' + outfit.title + '</h3>' +
          '<ul class="outfit-pieces">' + piecesHTML + '</ul>' +
          '<div class="outfit-footer">' +
            '<span class="outfit-price notranslate" translate="no">' + formatPrice(totalUSD) + '</span>' +
            '<button class="btn btn-accent" style="padding:9px 16px; font-size:0.85rem;" onclick="addOutfitToCart(\'' + outfit.id + '\')">+ Add Outfit</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  container.innerHTML = html;
}

// Öne Çıkan Ürünleri ekrana yazdır
function renderFeaturedProducts() {
  var grid = document.getElementById("featured-grid");
  if (!grid) return;

  var html = "";
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].featured === true) {
      html += createProductCardHTML(PRODUCTS[i]);
    }
  }
  grid.innerHTML = html;
}

window.onCurrencyChanged = function () {
  renderOutfits();
  renderFeaturedProducts();
};

document.addEventListener("DOMContentLoaded", function () {
  renderWelcomeMessage();
  startSloganRotator();
  renderOutfits();
  renderFeaturedProducts();
});
