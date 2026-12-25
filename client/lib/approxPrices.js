// Rough rupee rates used only to show buyers outside India what ₹ prices are
// worth in their own currency. Checkout is still charged in INR by Razorpay,
// and the buyer's bank sets the final amount. Review these every few months.
const INR_PER_UNIT = { USD: 92, CAD: 67, GBP: 122, EUR: 107 };
const SYMBOL = { USD: "US$", CAD: "C$", GBP: "£", EUR: "€" };

export function approxForeignPrices(inrAmount, codes = ["USD", "CAD", "GBP"]) {
  const amount = Number(inrAmount);
  if (!Number.isFinite(amount) || amount <= 0) return "";
  return codes
    .map((code) => `${SYMBOL[code]}${Math.max(1, Math.round(amount / INR_PER_UNIT[code]))}`)
    .join(" · ");
}
