import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, act } from "@testing-library/react";
import Matter from "matter-js";
import { VehicleCanvas } from "./VehicleCanvas";
import { useSimulationStore } from "../store/simulationStore";

// requestAnimationFrameを手動で進められるようにし、生きているコールバックを数える。
function mockAnimationFrames() {
  let nextId = 1;
  const callbacks = new Map<number, FrameRequestCallback>();
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    const id = nextId;
    nextId += 1;
    callbacks.set(id, callback);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => {
    callbacks.delete(id);
  });
  return {
    activeCount: () => callbacks.size,
    // 現在のコールバックを1回だけ呼ぶ（次フレームの登録はコールバック自身が行う）
    runFrame: (timeMs: number) => {
      const pending = [...callbacks.entries()];
      callbacks.clear();
      for (const [, callback] of pending) callback(timeMs);
    },
  };
}

// issue #616: 「もう一度」「最初から」のあと、ループが二重に動いて2倍速になった。
describe("VehicleCanvas の物理ループ起動", () => {
  beforeEach(() => {
    useSimulationStore.getState().reset();
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("一時停止からの再スタート後も、動いているループは1つだけ", () => {
    const frames = mockAnimationFrames();
    vi.spyOn(Matter.Render, "run").mockImplementation(() => undefined);

    render(<VehicleCanvas />);
    act(() => useSimulationStore.getState().startRun());
    expect(frames.activeCount()).toBe(1);
    act(() => useSimulationStore.getState().pauseRun());
    expect(frames.activeCount()).toBe(0);
    act(() => useSimulationStore.getState().restartRun());

    expect(useSimulationStore.getState().phase).toBe("running");
    expect(frames.activeCount()).toBe(1);
  });

  it("スロー再生では、通常の1/4のtickしか進まない（issue #60）", () => {
    const frames = mockAnimationFrames();
    vi.spyOn(Matter.Render, "run").mockImplementation(() => undefined);
    const update = vi.spyOn(Matter.Engine, "update");

    render(<VehicleCanvas />);
    act(() => useSimulationStore.getState().startRun());
    // 最初のフレームは時刻の基準を取るだけ。以後、約16.7ms間隔で4フレーム進める
    act(() => frames.runFrame(0));
    for (let frame = 1; frame <= 4; frame += 1) {
      act(() => frames.runFrame((frame * 1000) / 60));
    }
    expect(update).toHaveBeenCalledTimes(4);

    update.mockClear();
    act(() => useSimulationStore.getState().setSlowMotion(true));
    for (let frame = 5; frame <= 8; frame += 1) {
      act(() => frames.runFrame((frame * 1000) / 60));
    }
    expect(update).toHaveBeenCalledTimes(1);
  });
});
