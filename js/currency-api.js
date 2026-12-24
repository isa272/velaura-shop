// Canlı döviz kuru API işlemleri

// Varsayılan yedek kurlar (internet yoksa kullanılır)
var EXCHANGE_RATES = {
  USD: 1,
  EUR: 0.92,
  TRY: 35.5
};

var CURRENCY_SYMBOLS = {
  USD: "$",
  EUR: "€",
  TRY: "₺"
};

// Seçili para birimini localStorage'dan oku (yoksa USD)
function getCurrentCurrency() {
  var saved = localStorage.getItem("velaura_currency");
  if (saved) {
    return saved;
  }
  return "USD";
}

// Para birimini değiştir ve sayfadaki fiyatları yenile
function setCurrentCurrency(currencyCode) {
  localStorage.setItem("velaura_currency", currencyCode);
  if (typeof window.onCurrencyChanged === "function") {
    window.onCurrencyChanged();
  }
}

// Dolar fiyatını seçili para birimine çevir (Örn: "$120.00")
function formatPrice(priceUSD) {
  var code = getCurrentCurrency();
  var rate = EXCHANGE_RATES[code];
  if (!rate) {
    rate = 1;
  }
  var converted = priceUSD * rate;
  var symbol = CURRENCY_SYMBOLS[code] || "$";
  return symbol + converted.toFixed(2);
}

// Canlı kurları API'den çek
async function fetchLiveExchangeRates() {
  var badgeEl = document.getElementById("live-rate-badge");
  try {
    var response = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!response.ok) {
      throw new Error("API error");
    }

    var data = await response.json();
    EXCHANGE_RATES.EUR = data.rates.EUR;
    EXCHANGE_RATES.TRY = data.rates.TRY;

    if (badgeEl) {
      badgeEl.textContent =
        "Live API Rates: 1 USD = " +
        data.rates.EUR.toFixed(2) + " EUR | " +
        data.rates.TRY.toFixed(2) + " TRY";
    }

    if (typeof window.onCurrencyChanged === "function") {
      window.onCurrencyChanged();
    }
  } catch (error) {
    console.log("API error, using fallback rates:", error);
    if (badgeEl) {
      badgeEl.textContent =
        "Offline Fallback Rates: 1 USD = " +
        EXCHANGE_RATES.EUR + " EUR | " +
        EXCHANGE_RATES.TRY + " TRY";
    }
  }
}
