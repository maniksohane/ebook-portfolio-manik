const test = require("node:test");
const assert = require("node:assert/strict");
const { createCorsOriginCheck, parseClientOrigins } = require("../services/clientOrigins");

test("client origins support a trimmed comma-separated allowlist", () => {
  const origins = parseClientOrigins(
    "https://consultancyservices.in, https://www.consultancyservices.in,https://preview.example.test",
  );

  assert.deepEqual([...origins], [
    "https://consultancyservices.in",
    "https://www.consultancyservices.in",
    "https://preview.example.test",
  ]);
});

test("CORS allows listed and origin-free requests but rejects other websites", () => {
  const checkOrigin = createCorsOriginCheck(
    "https://consultancyservices.in,https://www.consultancyservices.in",
  );

  const check = (origin) => new Promise((resolve, reject) => {
    checkOrigin(origin, (error, allowed) => error ? reject(error) : resolve(allowed));
  });

  return Promise.all([
    assert.doesNotReject(async () => assert.equal(await check(undefined), true)),
    assert.doesNotReject(async () => assert.equal(await check("https://consultancyservices.in"), true)),
    assert.doesNotReject(async () => assert.equal(await check("https://www.consultancyservices.in"), true)),
    assert.doesNotReject(async () => assert.equal(await check("https://consultancyservices.in.example.com"), false)),
    assert.doesNotReject(async () => assert.equal(await check("https://example.com"), false)),
  ]);
});
