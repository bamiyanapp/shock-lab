import { describe, expect, it } from "vitest";
import { MAX_RIM_RATIO, MIN_RIM_RATIO, REFERENCE_RIM_RATIO, computeRimRatio } from "./tireProportions";
import { REFERENCE_ASPECT_RATIO } from "../physics/tireModel";

describe("computeRimRatio（扁平率から、ホイールの半径 ÷ タイヤの外径の半径。issue #827）", () => {
  it("基準の扁平率（55%）では、今までの絵と同じ比率（0.62）", () => {
    expect(REFERENCE_RIM_RATIO).toBeCloseTo(0.62, 10);
    expect(computeRimRatio(REFERENCE_ASPECT_RATIO)).toBeCloseTo(0.62, 10);
  });

  it("扁平率が低いほど、ホイールが大きく（ゴムが薄く）、高いほど、ホイールが小さい（ゴムが厚い）", () => {
    expect(computeRimRatio(25)).toBeGreaterThan(computeRimRatio(55));
    expect(computeRimRatio(55)).toBeGreaterThan(computeRimRatio(80));
    expect(computeRimRatio(80)).toBeGreaterThanOrEqual(computeRimRatio(90));
  });

  it("ゴムの厚み（1 − 比率）は、扁平率にほぼ比例する", () => {
    const sidewall = (aspectRatio: number) => 1 - computeRimRatio(aspectRatio);
    expect(sidewall(60) / sidewall(30)).toBeCloseTo(2, 5);
  });

  it("範囲の両端（25%・90%）でも、ホイールもゴムも、見える大きさに収まる", () => {
    for (const aspectRatio of [25, 90]) {
      const ratio = computeRimRatio(aspectRatio);
      expect(ratio).toBeGreaterThanOrEqual(MIN_RIM_RATIO);
      expect(ratio).toBeLessThanOrEqual(MAX_RIM_RATIO);
    }
    // 外径は変えない。ホイールは、必ず、外径より小さい。
    expect(MAX_RIM_RATIO).toBeLessThan(1);
    expect(MIN_RIM_RATIO).toBeGreaterThan(0.3);
  });

  it("範囲外・非数の扁平率でも、範囲内の比率を返す", () => {
    expect(computeRimRatio(0)).toBe(MAX_RIM_RATIO);
    expect(computeRimRatio(1000)).toBe(MIN_RIM_RATIO);
    expect(computeRimRatio(Number.NaN)).toBeCloseTo(REFERENCE_RIM_RATIO, 10);
  });
});
