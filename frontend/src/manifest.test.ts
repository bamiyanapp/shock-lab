import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

// public/manifest.jsonはPWAの表示名・起動範囲・アイコンを決める。
// GitHub Pagesのプロジェクトページ配信（/shock-lab/配下）から外れると
// ホーム画面起動が別範囲になり、index.htmlのtheme-colorと食い違うと
// 起動画面とブラウザの色がずれるため、両者とアイコンの実在を固定する
const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const manifest = JSON.parse(readFileSync(join(publicDir, "manifest.json"), "utf8")) as {
  name: string;
  short_name: string;
  start_url: string;
  scope: string;
  display: string;
  theme_color: string;
  background_color: string;
  icons: { src: string; sizes: string; type: string; purpose?: string }[];
};
const indexHtml = readFileSync(join(publicDir, "..", "index.html"), "utf8");

describe("manifest.json", () => {
  it("表示名・起動URL・範囲が/shock-lab/配下の単一ページ構成に合っている", () => {
    expect(manifest.short_name).toBe("ShockLab");
    expect(manifest.name).toContain(manifest.short_name);
    expect(manifest.start_url).toBe("/shock-lab/");
    expect(manifest.scope).toBe(manifest.start_url);
    expect(manifest.display).toBe("standalone");
  });

  it("テーマ色と背景色がindex.htmlのtheme-colorと一致する", () => {
    const themeColor = indexHtml.match(/<meta name="theme-color" content="([^"]+)"/)?.[1];
    expect(themeColor).toBeDefined();
    expect(manifest.theme_color).toBe(themeColor);
    expect(manifest.background_color).toBe(themeColor);
  });

  it("192px・512px・maskableのアイコンがそろい、実ファイルが存在する", () => {
    expect(manifest.icons.some((icon) => icon.sizes === "192x192")).toBe(true);
    expect(manifest.icons.some((icon) => icon.sizes === "512x512" && icon.purpose === "any")).toBe(true);
    expect(manifest.icons.some((icon) => icon.sizes === "512x512" && icon.purpose === "maskable")).toBe(true);
    for (const icon of manifest.icons) {
      expect(icon.type).toBe("image/png");
      expect(existsSync(join(publicDir, icon.src))).toBe(true);
    }
  });
});
