const test = require("node:test");
const assert = require("node:assert/strict");
const { currencyForCountry, localShopPrice, localOrderPrice } = require("../services/localPricing");

test("countries map to their currency, unsupported ones to USD, unknown to INR", () => {
  assert.equal(currencyForCountry("IN"), "INR");
  assert.equal(currencyForCountry("CA"), "CAD");
  assert.equal(currencyForCountry("DE"), "EUR");
  assert.equal(currencyForCountry("JP"), "USD");
  assert.equal(currencyForCountry("KW"), "USD");
  assert.equal(currencyForCountry(""), "INR");
});

test("prices round up to a shop price", () => {
  assert.equal(localShopPrice(999, 1 / 92), 10.99);
  assert.equal(localShopPrice(999, 1 / 67), 14.99);
  assert.equal(localShopPrice(999, 1.7), 1699);
});

test("order prices use live rates and fall back to fixed rates", async () => {
  const live = async () => ({ ok: true, json: async () => ({ result: "success", rates: { GBP: 0.0082 } }) });
  assert.deepEqual(await localOrderPrice(999, "GB", live), { currency: "GBP", amount: 899 });
  assert.deepEqual(await localOrderPrice(999, "IN", live), { currency: "INR", amount: 99900 });
});
