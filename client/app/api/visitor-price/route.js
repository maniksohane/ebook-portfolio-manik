import { currencyForCountry, FALLBACK_INR_PER_UNIT } from "../../../lib/localPrice.mjs";

export const dynamic = "force-dynamic";

async function inrRates() {
  try {
    // Free daily reference rates, cached for a day. Falls back to fixed rates.
    const response = await fetch("https://open.er-api.com/v6/latest/INR", { next: { revalidate: 86400 } });
    if (!response.ok) throw new Error(String(response.status));
    const data = await response.json();
    if (data?.result !== "success" || !data.rates) throw new Error("bad payload");
    return { rates: data.rates, source: "live" };
  } catch {
    const rates = Object.fromEntries(Object.entries(FALLBACK_INR_PER_UNIT).map(([code, inr]) => [code, 1 / inr]));
    return { rates, source: "fallback" };
  }
}

export async function GET(request) {
  const country = (request.headers.get("x-vercel-ip-country") || "").toUpperCase();
  const currency = currencyForCountry(country);
  if (!currency || currency === "INR") {
    return Response.json({ country, currency: "INR", rate: 1 }, { headers: { "Cache-Control": "private, no-store" } });
  }
  const { rates, source } = await inrRates();
  const rate = Number(rates[currency]) || Number(rates.USD);
  const finalCurrency = Number(rates[currency]) ? currency : "USD";
  return Response.json({ country, currency: finalCurrency, rate, source }, { headers: { "Cache-Control": "private, no-store" } });
}
