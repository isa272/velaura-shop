// Mağaza arama, filtreleme ve sıralama

function renderShopProducts() {
  var grid = document.getElementById("shop-grid");
  var countEl = document.getElementById("result-count");
  if (!grid) return;

  var searchInput = document.getElementById("search-input");
  var catSelect = document.getElementById("category-filter");
  var subSelect = document.getElementById("subcategory-filter");
  var priceInput = document.getElementById("price-filter");
  var sortSelect = document.getElementById("sort-filter");

  var searchText = "";
  if (searchInput) { searchText = searchInput.value.toLowerCase().trim(); }

  var category = "All";
  if (catSelect) { category = catSelect.value; }

  var subcategory = "All";
  if (subSelect) { subcategory = subSelect.value; }

  var maxPriceUSD = 1200;
  if (priceInput) { maxPriceUSD = Number(priceInput.value); }

  var sortBy = "default";
  if (sortSelect) { sortBy = sortSelect.value; }
  var wishlist = getWishlist();

  // Sadece Clothing seçiliyken alt kategori kutusunu göster
  var subGroup = document.getElementById("subcategory-group");
  if (subGroup) {
    if (category === "Clothing") {
      subGroup.style.display = "block";
    } else {
      subGroup.style.display = "none";
    }
  }

  // 1. Ürünleri filtrele
  var filtered = [];
  for (var i = 0; i < PRODUCTS.length; i++) {
    var product = PRODUCTS[i];

    // Arama kontrolü
    var nameLower = product.name.toLowerCase();
    var descLower = product.description.toLowerCase();
    var matchesSearch = nameLower.indexOf(searchText) !== -1 || descLower.indexOf(searchText) !== -1;

    // Kategori kontrolü
    var matchesCategory = false;
    if (category === "All") {
      matchesCategory = true;
    } else if (category === "Wishlist") {
      matchesCategory = wishlist.indexOf(product.id) !== -1;
    } else {
      matchesCategory = (product.category === category);
    }

    // Alt kategori kontrolü
    var matchesSub = true;
    if (category === "Clothing" && subcategory !== "All") {
      matchesSub = (product.subcategory === subcategory);
    }

    // Fiyat kontrolü
    var matchesPrice = product.priceUSD <= maxPriceUSD;

    if (matchesSearch && matchesCategory && matchesSub && matchesPrice) {
      filtered.push(product);
    }
  }

  // 2. Sıralama
  if (sortBy === "price-asc") {
    filtered.sort(function (a, b) { return a.priceUSD - b.priceUSD; });
  } else if (sortBy === "price-desc") {
    filtered.sort(function (a, b) { return b.priceUSD - a.priceUSD; });
  } else if (sortBy === "rating-desc") {
    filtered.sort(function (a, b) { return getProductRating(b) - getProductRating(a); });
  }

  // Sonuç sayısını yazdır
  if (countEl) {
    var extra = "";
    if (category === "Clothing" && subcategory !== "All") {
      extra = " in " + subcategory;
    }
    countEl.textContent = "Showing " + filtered.length + " products" + extra;
  }

  // Ekrana yazdır
  if (filtered.length === 0) {
    grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; padding:40px; color:var(--text-muted);">No products matched your filters. Try adjusting your search.</p>';
    return;
  }

  var html = "";
  for (var k = 0; k < filtered.length; k++) {
    html += createProductCardHTML(filtered[k]);
  }
  grid.innerHTML = html;
}

// Fiyat çubuğu etiketini güncelle
function updatePriceLabel() {
  var slider = document.getElementById("price-filter");
  var label = document.getElementById("price-filter-label");
  if (slider && label) {
    label.innerHTML = 'Max Price: <span class="notranslate" translate="no">' + formatPrice(Number(slider.value)) + '</span>';
  }
}

window.onCurrencyChanged = function () {
  updatePriceLabel();
  renderShopProducts();
};

document.addEventListener("DOMContentLoaded", function () {
  var params = new URLSearchParams(window.location.search);
  var urlCat = params.get("category");
  var urlSub = params.get("sub");

  var catSelect = document.getElementById("category-filter");
  var subSelect = document.getElementById("subcategory-filter");

  if (urlCat && catSelect) {
    catSelect.value = urlCat;
  }
  if (urlSub && subSelect) {
    subSelect.value = urlSub;
  }

  if (catSelect && subSelect) {
    catSelect.addEventListener("change", function () {
      if (catSelect.value !== "Clothing") {
        subSelect.value = "All";
      }
    });
  }

  var controlIds = ["search-input", "category-filter", "subcategory-filter", "price-filter", "sort-filter"];
  for (var i = 0; i < controlIds.length; i++) {
    var el = document.getElementById(controlIds[i]);
    if (el) {
      el.addEventListener("input", function () {
        updatePriceLabel();
        renderShopProducts();
      });
      el.addEventListener("change", function () {
        updatePriceLabel();
        renderShopProducts();
      });
    }
  }

  updatePriceLabel();
  renderShopProducts();
});
