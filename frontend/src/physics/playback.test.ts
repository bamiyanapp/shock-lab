import { describe, expect, it } from "vitest";
import { STEP_MS, SLOW_MOTION_SPEED, advancePlayback } from "./playback";

describe("advancePlayback（issue #60）", () => {
  it("通常速度では、1フレーム(約16.7ms)で1tick進む", () => {
    const result = advancePlayback(0, STEP_MS, 1);
    expect(result.steps).toBe(1);
    expect(result.remainderMs).toBeCloseTo(0);
  });

  it("スロー再生(0.25倍)では、4フレームで1tick進む", () => {
    let remainderMs = 0;
    let totalSteps = 0;
    for (let frame = 0; frame < 4; frame += 1) {
      const result = advancePlayback(remainderMs, STEP_MS, SLOW_MOTION_SPEED);
      totalSteps += result.steps;
      remainderMs = result.remainderMs;
    }
    expect(totalSteps).toBe(1);
    expect(remainderMs).toBeCloseTo(0);
  });

  it("端数は次のフレームへ持ち越し、tickを取りこぼさない", () => {
    // 120Hzの画面（1フレーム約8.3ms）でも、2フレームで1tickになる
    const first = advancePlayback(0, STEP_MS / 2, 1);
    expect(first.steps).toBe(0);
    const second = advancePlayback(first.remainderMs, STEP_MS / 2, 1);
    expect(second.steps).toBe(1);
  });

  it("長い間隔が空いても、1フレームのtick数は上限で抑える", () => {
    const result = advancePlayback(0, 10_000, 1);
    expect(result.steps).toBeLessThanOrEqual(6);
  });

  it("負の経過時間では進まない", () => {
    expect(advancePlayback(0, -100, 1).steps).toBe(0);
  });
});
