const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { test } = require("node:test");
const { checkBundleSize } = require("./check-bundle-size.js");

function makeDist(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bundle-size-"));
  for (const [name, size] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), Buffer.alloc(size));
  }
  return dir;
}

test("JS/CSSの合計が上限内ならok", () => {
  const dir = makeDist({ "assets/index.js": 1000, "assets/index.css": 500, "icon.png": 999999 });
  const { ok, results } = checkBundleSize(dir, [
    { label: "JS", extension: ".js", maxBytes: 2000 },
    { label: "CSS", extension: ".css", maxBytes: 2000 },
  ]);
  assert.equal(ok, true);
  assert.equal(results[0].totalBytes, 1000);
});

test("上限を超えたらokでない", () => {
  const dir = makeDist({ "assets/index.js": 3000 });
  const { ok } = checkBundleSize(dir, [{ label: "JS", extension: ".js", maxBytes: 2000 }]);
  assert.equal(ok, false);
});
