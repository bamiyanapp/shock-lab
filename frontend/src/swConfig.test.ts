import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// public/sw-config.jsは、共有Service Worker（symlink先のsw.js）が
// importScriptsで読み込む設定。GitHub Pagesのプロジェクトページ配信
// （/shock-lab/サブパス）であることと、バックエンドAPIを持たないため
// キャッシュ対象のAPIホストが空であることを固定する
const configText = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "..", "public", "sw-config.js"),
  "utf8"
);

describe("sw-config", () => {
  it("先読みは/shock-lab/サブパスのトップのみで、APIホストはキャッシュ対象に含めない", () => {
    expect(configText).toMatch(/precacheUrls:\s*\[\s*"\/shock-lab\/"\s*\]/);
    expect(configText).toMatch(/apiHostnames:\s*\[\s*\]/);
  });

  it("キャッシュ版数がv<数字>形式である", () => {
    expect(configText).toMatch(/cacheVersion:\s*"v\d+"/);
  });
});
