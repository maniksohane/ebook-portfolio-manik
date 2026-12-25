// Country-specific display prices. The store still charges in INR through
// Razorpay; these amounts only help visitors outside India understand the price.

// Keep in step with server/services/localPricing.js, which charges these prices.
const SUPPORTED = new Set(["USD", "CAD", "GBP", "EUR", "AUD", "NZD", "SGD", "AED", "SAR", "QAR", "CHF", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "RON", "ZAR", "MYR", "PHP", "THB", "HKD", "LKR", "BDT", "NPR", "MXN", "BRL", "ILS", "EGP", "KES"]);
const EURO = ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"];
const COUNTRY_CURRENCY = {
  IN: "INR", US: "USD", CA: "CAD", GB: "GBP", AU: "AUD", NZ: "NZD", SG: "SGD", AE: "AED", SA: "SAR", QA: "QAR",
  CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", ZA: "ZAR", MY: "MYR",
  PH: "PHP", TH: "THB", HK: "HKD", LK: "LKR", BD: "BDT", NP: "NPR", MX: "MXN", BR: "BRL", IL: "ILS", EG: "EGP", KE: "KES",
  ...Object.fromEntries(EURO.map((code) => [code, "EUR"])),
};

// Used only if the daily rate lookup fails. Rupees per one unit, December 2026.
export const FALLBACK_INR_PER_UNIT = { USD: 92, CAD: 67, GBP: 122, EUR: 107, AUD: 60, SGD: 71, AED: 25 };

export function currencyForCountry(country) {
  const code = String(country || "").toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return null;
  const currency = COUNTRY_CURRENCY[code] || "USD";
  return currency === "INR" || SUPPORTED.has(currency) ? currency : "USD";
}

// Converts the INR price and rounds it to a familiar shop price, such as
// 10.86 -> 10.99, or 1698 -> 1,699 for currencies with large unit values.
export function localShopPrice(inrAmount, rate) {
  const amount = Number(inrAmount) * Number(rate);
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  if (amount >= 100) return Math.ceil(amount / 10) * 10 - 1;
  return Math.ceil(amount) - 0.01;
}

export function formatLocalPrice(inrAmount, currency, rate) {
  const amount = localShopPrice(inrAmount, rate);
  if (!amount) return "";
  const whole = amount >= 100;
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: whole ? 0 : 2,
    minimumFractionDigits: whole ? 0 : 2,
  }).format(amount);
}

let pending;
export function loadVisitorPrice() {
  if (!pending) {
    pending = fetch("/api/visitor-price", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .catch(() => null);
  }
  return pending;
}
