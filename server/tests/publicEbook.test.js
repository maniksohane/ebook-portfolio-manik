const test = require("node:test");
const assert = require("node:assert/strict");
const Module = require("node:module");

test("public e-book responses hide the author and private file paths", () => {
  const fakeSupabase = { storage: { from: () => ({ getPublicUrl: (p) => ({ data: { publicUrl: `https://cdn.test/${p}` } }) }) } };
  const originalLoad = Module._load;
  Module._load = function (request, parent, isMain) {
    if (request === "../config/supabase") return fakeSupabase;
    return originalLoad.call(this, request, parent, isMain);
  };
  try {
    delete require.cache[require.resolve("../controllers/ebookController")];
    const { publicEbook } = require("../controllers/ebookController");
    const result = publicEbook({ id: "b1", title: "Book", author: "Someone", file_path: "ebooks/b1.pdf", preview_path: "p/b1.pdf", cover_path: "covers/b1.png" });
    assert.equal(result.author, undefined);
    assert.equal(result.file_path, undefined);
    assert.equal(result.preview_path, undefined);
    assert.equal(result.coverImage, "https://cdn.test/covers/b1.png");
    assert.equal(result.title, "Book");
  } finally {
    Module._load = originalLoad;
  }
});
