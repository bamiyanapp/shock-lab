import { describe, expect, it } from "vitest";
import { CONTENT_SECURITY_POLICY } from "./contentSecurityPolicy";

function directives(): Map<string, string[]> {
  return new Map(
    CONTENT_SECURITY_POLICY.split(";").map((part) => {
      const [name, ...values] = part.trim().split(/\s+/);
      return [name, values];
    }),
  );
}

describe("CONTENT_SECURITY_POLICY（issue #699）", () => {
  it("スクリプトは同一オリジンのみで、インライン実行とevalを許可しない", () => {
    expect(directives().get("script-src")).toEqual(["'self'"]);
    expect(CONTENT_SECURITY_POLICY).not.toContain("'unsafe-eval'");
  });

  it("外部ドメインへの読み込みを許可しない（フォント同梱済み、issue #505）", () => {
    expect(CONTENT_SECURITY_POLICY).not.toMatch(/https?:\/\//);
    expect(directives().get("default-src")).toEqual(["'self'"]);
    expect(directives().get("connect-src")).toEqual(["'self'"]);
    expect(directives().get("font-src")).toContain("'self'");
  });

  it("プラグイン埋め込みとbase書き換えを塞ぐ", () => {
    expect(directives().get("object-src")).toEqual(["'none'"]);
    expect(directives().get("base-uri")).toEqual(["'self'"]);
  });
});
