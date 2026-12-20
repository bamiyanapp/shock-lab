import { describe, expect, it } from "vitest";
// Node標準モジュール（node:fs等）は、型定義（@types/node）が無く、tsc -bで失敗するため使わない。
// Viteの?rawで、ファイルの中身を文字列として読む。
import configText from "../public/sw-config.js?raw";

// public/sw-config.jsは、共有Service Worker（symlink先のsw.js）が
// importScriptsで読み込む設定。GitHub Pagesのプロジェクトページ配信
// （/shock-lab/サブパス）であることと、バックエンドAPIを持たないため
// キャッシュ対象のAPIホストが空であることを固定する

describe("sw-config", () => {
  it("先読みは/shock-lab/サブパスのトップのみで、APIホストはキャッシュ対象に含めない", () => {
    expect(configText).toMatch(/precacheUrls:\s*\[\s*"\/shock-lab\/"\s*\]/);
    expect(configText).toMatch(/apiHostnames:\s*\[\s*\]/);
  });

  it("キャッシュ版数がv<数字>形式である", () => {
    expect(configText).toMatch(/cacheVersion:\s*"v\d+"/);
  });
});
