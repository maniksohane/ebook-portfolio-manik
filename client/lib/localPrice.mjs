// Country-specific display prices. The store still charges in INR through
// Razorpay; these amounts only help visitors outside India understand the price.

const EURO = ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"];

const COUNTRY_CURRENCY = {
  IN: "INR", US: "USD", CA: "CAD", GB: "GBP", AU: "AUD", NZ: "NZD", SG: "SGD", AE: "AED", SA: "SAR",
  QA: "QAR", KW: "KWD", OM: "OMR", BH: "BHD", CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN",
  CZ: "CZK", HU: "HUF", RO: "RON", ZA: "ZAR", NG: "NGN", KE: "KES", EG: "EGP", MY: "MYR", PH: "PHP",
  ID: "IDR", TH: "THB", VN: "VND", JP: "JPY", KR: "KRW", HK: "HKD", CN: "CNY", TW: "TWD", LK: "LKR",
  BD: "BDT", NP: "NPR", PK: "PKR", BR: "BRL", MX: "MXN", IL: "ILS", TR: "TRY",
  ...Object.fromEntries(EURO.map((code) => [code, "EUR"])),
};

// Used only if the daily rate lookup fails. Rupees per one unit, December 2026.
export const FALLBACK_INR_PER_UNIT = { USD: 92, CAD: 67, GBP: 122, EUR: 107, AUD: 60, SGD: 71, AED: 25 };

export function currencyForCountry(country) {
  if (!country) return null;
  return COUNTRY_CURRENCY[country] || "USD";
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
