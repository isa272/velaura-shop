/* =========================================================
   VELAURA - Mağaza Sayfası Scripti (shop.js)
   - Kategori (Clothing, Shoes, Watches, Wishlist) ve
     Alt Kategori (Jackets, Shirts, Dresses) filtreleme
   - İsme göre canlı arama (sayfa yenilenmeden)
   - Maksimum fiyat filtresi & sıralama
   ========================================================= */

function renderShopProducts() {
  const grid = document.getElementById("shop-grid");
  const countEl = document.getElementById("result-count");
  if (!grid) return;

  const searchText = (document.getElementById("search-input")?.value || "").toLowerCase().trim();
  const category = document.getElementById("category-filter")?.value || "All";
  const subcategory = document.getElementById("subcategory-filter")?.value || "All";
  const maxPriceUSD = Number(document.getElementById("price-filter")?.value || 1200);
  const sortBy = document.getElementById("sort-filter")?.value || "default";
  const wishlist = getWishlist();

  // Alt kategori seçicisini sadece Clothing seçiliyken aktif/görünür göster
  const subGroup = document.getElementById("subcategory-group");
  if (subGroup) {
    subGroup.style.display = category === "Clothing" ? "block" : "none";
  }

  // 1. Filtreleme
  let filtered = PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchText) ||
                          product.description.toLowerCase().includes(searchText);
    const matchesCategory =
      category === "All" ? true :
      category === "Wishlist" ? wishlist.includes(product.id) :
      product.category === category;
    const matchesSub =
      category !== "Clothing" || subcategory === "All"
        ? true
        : product.subcategory === subcategory;
    const matchesPrice = product.priceUSD <= maxPriceUSD;

    return matchesSearch && matchesCategory && matchesSub && matchesPrice;
  });

  // 2. Sıralama
  if (sortBy === "price-asc") {
    filtered.sort((a, b) => a.priceUSD - b.priceUSD);
  } else if (sortBy === "price-desc") {
    filtered.sort((a, b) => b.priceUSD - a.priceUSD);
  } else if (sortBy === "rating-desc") {
    filtered.sort((a, b) => getProductRating(b) - getProductRating(a));
  }

  // Sonuç sayısını yazdır
  if (countEl) {
    const label = category === "Clothing" && subcategory !== "All" ? ` in ${subcategory}` : "";
    countEl.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? "" : "s"}${label}`;
  }

  // Ekrana çiz
  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:40px; color:var(--text-muted);">No products matched your filters. Try adjusting your search.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(createProductCardHTML).join("");
}

// Fiyat slider etiketi güncelleme (Chrome çevirisine karşı korumalı)
function updatePriceLabel() {
  const slider = document.getElementById("price-filter");
  const label = document.getElementById("price-filter-label");
  if (slider && label) {
    label.innerHTML = `Max Price: <span class="notranslate" translate="no">${formatPrice(Number(slider.value))}</span>`;
  }
}

window.onCurrencyChanged = function () {
  updatePriceLabel();
  renderShopProducts();
};

document.addEventListener("DOMContentLoaded", () => {
  // URL'den kategori ve alt kategori geldiyse otomatik seç (örn: shop.html?category=Clothing&sub=Jackets)
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get("category");
  const urlSub = params.get("sub");

  const catSelect = document.getElementById("category-filter");
  const subSelect = document.getElementById("subcategory-filter");

  if (urlCat && catSelect) {
    catSelect.value = urlCat;
  }
  if (urlSub && subSelect) {
    subSelect.value = urlSub;
  }

  // Kategori değişince alt kategoriyi sıfırla
  if (catSelect && subSelect) {
    catSelect.addEventListener("change", () => {
      if (catSelect.value !== "Clothing") {
        subSelect.value = "All";
      }
    });
  }

  // Input olaylarını bağla (sayfa yenilenmeden anlık filtreleme)
  ["search-input", "category-filter", "subcategory-filter", "price-filter", "sort-filter"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", () => {
        updatePriceLabel();
        renderShopProducts();
      });
      el.addEventListener("change", () => {
        updatePriceLabel();
        renderShopProducts();
      });
    }
  });

  updatePriceLabel();
  renderShopProducts();
});
