import { describe, expect, it } from "vitest";
import { KMH_PER_MS, kmhToMs, msToKmh, normalizeAngleRad } from "./units";

describe("normalizeAngleRad", () => {
  it("範囲内の角度はそのまま返す", () => {
    expect(normalizeAngleRad(0)).toBe(0);
    expect(normalizeAngleRad(1)).toBeCloseTo(1, 10);
    expect(normalizeAngleRad(-1)).toBeCloseTo(-1, 10);
  });

  it("何回転していても、向きが同じなら同じ値になる", () => {
    expect(normalizeAngleRad(Math.PI * 2)).toBeCloseTo(0, 10);
    expect(normalizeAngleRad(Math.PI * 4 + 0.5)).toBeCloseTo(0.5, 10);
    expect(normalizeAngleRad(-Math.PI * 6 - 0.5)).toBeCloseTo(-0.5, 10);
  });

  it("逆さま（π・3π・-π）は絶対値πになる", () => {
    expect(Math.abs(normalizeAngleRad(Math.PI))).toBeCloseTo(Math.PI, 10);
    expect(Math.abs(normalizeAngleRad(Math.PI * 3))).toBeCloseTo(Math.PI, 10);
    expect(Math.abs(normalizeAngleRad(-Math.PI))).toBeCloseTo(Math.PI, 10);
  });
});

describe("速度の換算（m/s と km/h。issue #828）", () => {
  it("1m/sは3.6km/h", () => {
    expect(KMH_PER_MS).toBeCloseTo(3.6, 10);
    expect(msToKmh(10)).toBeCloseTo(36, 10);
    expect(msToKmh(30)).toBeCloseTo(108, 10);
  });

  it("km/hからm/sへ戻すと、浮動小数点の誤差を残さない", () => {
    // 誤差が残ると、10.000000000000002のように、長い小数の文字になる。
    expect(String(kmhToMs(36))).toBe("10");
    expect(String(kmhToMs(108))).toBe("30");
    expect(String(kmhToMs(18))).toBe("5");
    expect(kmhToMs(37)).toBeCloseTo(10.277778, 6);
  });

  it("往復しても、表示のkm/h（整数）は変わらない", () => {
    for (let kmh = 18; kmh <= 108; kmh += 1) {
      expect(Math.round(msToKmh(kmhToMs(kmh)))).toBe(kmh);
    }
  });
});
