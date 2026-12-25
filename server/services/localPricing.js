// Country-specific prices for e-book orders. The stored price is in INR; a
// visitor outside India is charged the same value in their own currency,
// rounded to a shop price (10.86 -> 10.99). Keep this file in step with
// client/lib/localPrice.mjs, which shows the same prices on the store.

// Two-decimal currencies only. Other countries pay in USD.
const SUPPORTED = new Set(["USD", "CAD", "GBP", "EUR", "AUD", "NZD", "SGD", "AED", "SAR", "QAR", "CHF", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "RON", "ZAR", "MYR", "PHP", "THB", "HKD", "LKR", "BDT", "NPR", "MXN", "BRL", "ILS", "EGP", "KES"]);
const EURO = ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"];
const COUNTRY_CURRENCY = {
  IN: "INR", US: "USD", CA: "CAD", GB: "GBP", AU: "AUD", NZ: "NZD", SG: "SGD", AE: "AED", SA: "SAR", QA: "QAR",
  CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", ZA: "ZAR", MY: "MYR",
  PH: "PHP", TH: "THB", HK: "HKD", LK: "LKR", BD: "BDT", NP: "NPR", MX: "MXN", BR: "BRL", IL: "ILS", EG: "EGP", KE: "KES",
  ...Object.fromEntries(EURO.map((code) => [code, "EUR"])),
};
// Used only if the daily rate lookup fails. Rupees per one unit, December 2026.
const FALLBACK_INR_PER_UNIT = { USD: 92, CAD: 67, GBP: 122, EUR: 107, AUD: 60, SGD: 71, AED: 25 };

function currencyForCountry(country) {
  const code = String(country || "").toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return "INR";
  const currency = COUNTRY_CURRENCY[code] || "USD";
  return currency === "INR" || SUPPORTED.has(currency) ? currency : "USD";
}

function localShopPrice(inrAmount, rate) {
  const amount = Number(inrAmount) * Number(rate);
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  if (amount >= 100) return Math.ceil(amount / 10) * 10 - 1;
  return Math.ceil(amount) - 0.01;
}

let cache = { at: 0, rates: null };
async function inrRates(fetchImpl = globalThis.fetch) {
  if (cache.rates && Date.now() - cache.at < 12 * 3600 * 1000) return cache.rates;
  try {
    const response = await fetchImpl("https://open.er-api.com/v6/latest/INR", { signal: AbortSignal.timeout(4000) });
    const data = await response.json();
    if (!response.ok || data?.result !== "success" || !data.rates) throw new Error("bad rates");
    cache = { at: Date.now(), rates: data.rates };
    return data.rates;
  } catch {
    return Object.fromEntries(Object.entries(FALLBACK_INR_PER_UNIT).map(([code, inr]) => [code, 1 / inr]));
  }
}

// Returns { currency, amount } with amount in the currency's smallest unit.
async function localOrderPrice(inrPrice, country, fetchImpl) {
  const inrMinor = Math.round(Number(inrPrice) * 100);
  let currency = currencyForCountry(country);
  if (currency === "INR") return { currency: "INR", amount: inrMinor };
  const rates = await inrRates(fetchImpl);
  if (!Number(rates[currency])) currency = "USD";
  const price = localShopPrice(inrPrice, rates[currency]);
  if (!price) return { currency: "INR", amount: inrMinor };
  return { currency, amount: Math.round(price * 100) };
}

module.exports = { currencyForCountry, localShopPrice, localOrderPrice, inrRates, FALLBACK_INR_PER_UNIT };
