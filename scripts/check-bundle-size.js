// ビルド成果物のJS/CSSサイズが上限を超えていないか確認する（issue #699）。
// フォント・画像・音声は対象外（表示速度に直結するJS/CSSの肥大化を検知する）。
// 上限は2026-12-17時点の実測（JS約808KB・CSS約670KB）に約1割の余裕を持たせた値。
// 意図的に増やす場合は、理由を添えて上限を引き上げること。
const fs = require("node:fs");
const path = require("node:path");

const LIMITS = [
  { label: "JS", extension: ".js", maxBytes: 900 * 1024 },
  { label: "CSS", extension: ".css", maxBytes: 750 * 1024 },
];

function collectFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? collectFiles(full) : [full];
  });
}

function checkBundleSize(distDir, limits = LIMITS) {
  const files = collectFiles(distDir);
  const results = limits.map(({ label, extension, maxBytes }) => {
    const totalBytes = files
      .filter((file) => file.endsWith(extension))
      .reduce((sum, file) => sum + fs.statSync(file).size, 0);
    return { label, totalBytes, maxBytes, ok: totalBytes <= maxBytes };
  });
  return { ok: results.every((r) => r.ok), results };
}

if (require.main === module) {
  const distDir = path.join(__dirname, "..", "frontend", "dist");
  if (!fs.existsSync(distDir)) {
    console.error("frontend/distがありません。先に `npm --prefix frontend run build` を実行してください。");
    process.exit(1);
  }
  const { ok, results } = checkBundleSize(distDir);
  for (const { label, totalBytes, maxBytes } of results) {
    console.log(`${label}: ${Math.round(totalBytes / 1024)}KB / 上限${Math.round(maxBytes / 1024)}KB`);
  }
  if (!ok) {
    console.error("バンドルサイズが上限を超えています。");
    process.exit(1);
  }
}

module.exports = { LIMITS, checkBundleSize };
