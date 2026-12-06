import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, act } from "@testing-library/react";
import Matter from "matter-js";
import { VehicleCanvas } from "./VehicleCanvas";
import { useSimulationStore } from "../store/simulationStore";

// issue #616: 「もう一度」「最初から」のあと、Runnerが二重に動いて2倍速になった。
describe("VehicleCanvas のRunner起動", () => {
  beforeEach(() => {
    useSimulationStore.getState().reset();
  });
  afterEach(() => vi.restoreAllMocks());

  it("一時停止からの再スタート後も、動いているRunnerは1つだけ", () => {
    // Runnerごとの「stopされずに積まれたrun回数」。2以上なら、ループが二重に動く。
    const active = new Map<Matter.Runner, number>();
    vi.spyOn(Matter.Runner, "run").mockImplementation(((runner: Matter.Runner) => {
      active.set(runner, (active.get(runner) ?? 0) + 1);
      return runner;
    }) as unknown as typeof Matter.Runner.run);
    vi.spyOn(Matter.Runner, "stop").mockImplementation((runner: Matter.Runner) => {
      active.set(runner, 0);
    });

    vi.spyOn(Matter.Render, "run").mockImplementation(() => undefined);

    render(<VehicleCanvas />);
    act(() => useSimulationStore.getState().startRun());
    act(() => useSimulationStore.getState().pauseRun());
    act(() => useSimulationStore.getState().restartRun());

    expect(useSimulationStore.getState().phase).toBe("running");
    expect(Math.max(...active.values())).toBe(1);
  });
});
