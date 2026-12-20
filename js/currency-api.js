/* =========================================================
   VELAURA - Canlı Döviz Kuru API Modülü (currency-api.js)
   Kullanılan Ücretsiz API: ExchangeRate-API Open Access (API Key gerektirmez!)
   Endpoint: https://open.er-api.com/v6/latest/USD
   ========================================================= */

// Varsayılan (yedek) kurlar - internet yoksa veya API yanıt vermezse kullanılır
let EXCHANGE_RATES = {
  USD: 1,
  EUR: 0.92,
  TRY: 35.5
};

const CURRENCY_SYMBOLS = {
  USD: "$",
  EUR: "€",
  TRY: "₺"
};

// Seçili para birimini localStorage'dan al (varsayılan USD)
function getCurrentCurrency() {
  return localStorage.getItem("velaura_currency") || "USD";
}

// Para birimini değiştir ve sayfayı güncelle
function setCurrentCurrency(currencyCode) {
  localStorage.setItem("velaura_currency", currencyCode);
  // Sayfa özelindeki güncelleme fonksiyonunu çağır (varsa)
  if (typeof window.onCurrencyChanged === "function") {
    window.onCurrencyChanged();
  }
}

// Fiyatı seçili para birimine çevirip sembollü metin döndürür (Örn: "$120.00" veya "₺4,260.00")
function formatPrice(priceUSD) {
  const code = getCurrentCurrency();
  const rate = EXCHANGE_RATES[code] || 1;
  const converted = priceUSD * rate;
  const symbol = CURRENCY_SYMBOLS[code] || "$";
  return symbol + converted.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Canlı döviz kurlarını ücretsiz açık API'den çeken fonksiyon
async function fetchLiveExchangeRates() {
  const badgeEl = document.getElementById("live-rate-badge");
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!response.ok) throw new Error("API yanıt vermedi");

    const data = await response.json();
    // Gelen canlı kurları kaydet
    EXCHANGE_RATES.EUR = data.rates.EUR;
    EXCHANGE_RATES.TRY = data.rates.TRY;

    if (badgeEl) {
      badgeEl.textContent = `Live API Rates: 1 USD = ${data.rates.EUR.toFixed(2)} EUR | ${data.rates.TRY.toFixed(2)} TRY`;
    }

    // Kurlar gelince ekrandaki fiyatları yenile
    if (typeof window.onCurrencyChanged === "function") {
      window.onCurrencyChanged();
    }
  } catch (error) {
    console.warn("Canlı kur çekilemedi, yedek kurlar kullanılıyor:", error);
    if (badgeEl) {
      badgeEl.textContent = `Offline Fallback Rates: 1 USD = ${EXCHANGE_RATES.EUR} EUR | ${EXCHANGE_RATES.TRY} TRY`;
    }
  }
}
