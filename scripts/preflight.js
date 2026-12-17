// push前にローカルでまとめて確認するためのスクリプト（issue #699）。
// 使い方: ルートで `npm run preflight`（frontendで `npm ci` 済みであること）。
// CIと同じくlint・単体テスト・buildを実行し、失敗した時点で止める。
// E2E（Playwright）はブラウザ取得が必要なため含めない（CIで確認する）。
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");

const STEPS = [
  ["frontend lint", "npm", ["run", "lint"], "frontend"],
  ["frontend test", "npm", ["test"], "frontend"],
  ["frontend build", "npm", ["run", "build"], "frontend"],
  ["bundle size", "node", ["scripts/check-bundle-size.js"], "."],
];

function runSteps(steps, spawn = spawnSync) {
  for (const [label, command, args, cwd] of steps) {
    console.log(`\n=== preflight: ${label} ===`);
    const result = spawn(command, args, {
      cwd: path.join(ROOT, cwd),
      stdio: "inherit",
      shell: process.platform === "win32",
    });
    if (result.status !== 0) {
      console.error(`preflight失敗: ${label}`);
      return result.status ?? 1;
    }
  }
  console.log("\npreflight成功");
  return 0;
}

if (require.main === module) {
  process.exit(runSteps(STEPS));
}

module.exports = { STEPS, runSteps };
