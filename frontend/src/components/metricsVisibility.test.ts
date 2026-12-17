import { describe, expect, it } from "vitest";
import { shouldShowMetrics } from "./metricsVisibility";

// issue #553: 走行前は表示するデータが無く、走行中はグラフが見えないため隠す。
// 一時停止中と終了後だけ表示する。
describe("shouldShowMetrics", () => {
  it("走行前（idle）と走行中（running）は隠す", () => {
    expect(shouldShowMetrics("idle")).toBe(false);
    expect(shouldShowMetrics("running")).toBe(false);
  });

  it("一時停止中（paused）と終了後（finished）は表示する", () => {
    expect(shouldShowMetrics("paused")).toBe(true);
    expect(shouldShowMetrics("finished")).toBe(true);
  });
});
