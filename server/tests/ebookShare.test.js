const test = require("node:test");
const assert = require("node:assert/strict");

test("ebook sharing creates a book-specific deep link and encoded service URLs", async () => {
  const { buildEbookShare, ebookAnchor } = await import("../../client/lib/ebookShare.mjs");
  const ebook = { id: "book-1", slug: "power-platform-guide", title: "Power & Platform", author: "Manikya" };
  const share = buildEbookShare(ebook, "https://ebooks.example.com/somewhere?old=true");

  assert.equal(ebookAnchor(ebook), "ebook-power-platform-guide");
  assert.equal(share.url, "https://ebooks.example.com/ebooks#ebook-power-platform-guide");
  assert.match(share.services.whatsapp, /^https:\/\/wa\.me\/\?text=/);
  assert.match(share.services.linkedin, /^https:\/\/www\.linkedin\.com\/sharing\/share-offsite\/\?url=/);
  assert.match(share.services.telegram, /^https:\/\/t\.me\/share\/url\?/);
  assert.match(share.services.twitter, /^https:\/\/twitter\.com\/intent\/tweet\?/);
  assert.match(share.services.email, /^mailto:\?subject=/);
  assert.match(share.services.outlook, /^https:\/\/outlook\.office\.com\/mail\/deeplink\/compose\?/);
  assert.match(share.services.facebook, /^https:\/\/www\.facebook\.com\/sharer\/sharer\.php\?u=/);
  assert.ok(decodeURIComponent(share.services.whatsapp).includes(share.url));
});

test("ebook sharing falls back to a stable ID anchor", async () => {
  const { ebookAnchor } = await import("../../client/lib/ebookShare.mjs");
  assert.equal(ebookAnchor({ id: "A Book / 42" }), "ebook-a-book-42");
});
