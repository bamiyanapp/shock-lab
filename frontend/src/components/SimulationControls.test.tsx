import { describe, expect, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SimulationControls } from "./SimulationControls";
import { useSimulationStore } from "../store/simulationStore";

describe("SimulationControls", () => {
  beforeEach(() => {
    useSimulationStore.getState().reset();
  });

  it("starts stopped and shows a 開始 button", () => {
    render(<SimulationControls />);
    expect(useSimulationStore.getState().phase).not.toBe("running");
    expect(screen.getByRole("button", { name: "開始" })).toBeInTheDocument();
  });

  it("toggles isRunning and the button label when clicked", async () => {
    const user = userEvent.setup();
    render(<SimulationControls />);

    await user.click(screen.getByRole("button", { name: "開始" }));
    expect(useSimulationStore.getState().phase).toBe("running");
    expect(screen.getByRole("button", { name: "一時停止" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "一時停止" }));
    expect(useSimulationStore.getState().phase).not.toBe("running");
  });

  it("shows separate 再開/最初から buttons after pausing instead of 開始", async () => {
    const user = userEvent.setup();
    render(<SimulationControls />);

    await user.click(screen.getByRole("button", { name: "開始" }));
    await user.click(screen.getByRole("button", { name: "一時停止" }));

    expect(screen.queryByRole("button", { name: "開始" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "再開" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "最初から" })).toBeInTheDocument();
  });

  it("再開 resumes without touching runToken or clearing history", async () => {
    const user = userEvent.setup();
    render(<SimulationControls />);

    await user.click(screen.getByRole("button", { name: "開始" }));
    useSimulationStore.getState().setMetrics(
      {
      speed: 5,
      suspensionStroke: 0,
      rearSuspensionStroke: 0,
      verticalG: 0,
      maxImpact: 0,
      isBottomedOut: false,
      bottomOutCount: 0,
    },
      { timeSec: 0.1, distanceM: 1, verticalG: 0, frontStroke: 0, rearStroke: 0, isBottomedOut: false }
    );
    await user.click(screen.getByRole("button", { name: "一時停止" }));
    const runTokenBeforeResume = useSimulationStore.getState().runToken;

    await user.click(screen.getByRole("button", { name: "再開" }));

    expect(useSimulationStore.getState().phase).toBe("running");
    expect(useSimulationStore.getState().runToken).toBe(runTokenBeforeResume);
    expect(useSimulationStore.getState().metricsHistory).toHaveLength(1);
  });

  it("最初から increments runToken, clears history, and starts running", async () => {
    const user = userEvent.setup();
    render(<SimulationControls />);

    await user.click(screen.getByRole("button", { name: "開始" }));
    useSimulationStore.getState().setMetrics(
      {
      speed: 5,
      suspensionStroke: 0,
      rearSuspensionStroke: 0,
      verticalG: 0,
      maxImpact: 0,
      isBottomedOut: false,
      bottomOutCount: 0,
    },
      { timeSec: 0.1, distanceM: 1, verticalG: 0, frontStroke: 0, rearStroke: 0, isBottomedOut: false }
    );
    await user.click(screen.getByRole("button", { name: "一時停止" }));
    const runTokenBeforeRestart = useSimulationStore.getState().runToken;

    await user.click(screen.getByRole("button", { name: "最初から" }));

    expect(useSimulationStore.getState().phase).toBe("running");
    expect(useSimulationStore.getState().runToken).toBe(runTokenBeforeRestart + 1);
    expect(useSimulationStore.getState().metricsHistory).toHaveLength(0);
  });

  it("ミュートトグルでisMutedが切り替わり、表示も追従する（issue #53）", async () => {
    const user = userEvent.setup();
    render(<SimulationControls />);

    const muteButton = screen.getByRole("button", { name: "ミュート" });
    expect(useSimulationStore.getState().isMuted).toBe(false);
    expect(muteButton).toHaveAttribute("aria-pressed", "false");

    await user.click(muteButton);
    expect(useSimulationStore.getState().isMuted).toBe(true);
    expect(screen.getByRole("button", { name: "ミュート" })).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "ミュート" }));
    expect(useSimulationStore.getState().isMuted).toBe(false);
    expect(screen.getByRole("button", { name: "ミュート" })).toHaveAttribute("aria-pressed", "false");
  });

  it("スロー再生トグルでisSlowMotionが切り替わり、表示も追従する（issue #60）", async () => {
    const user = userEvent.setup();
    render(<SimulationControls />);

    const slowButton = screen.getByRole("button", { name: "スロー再生" });
    expect(useSimulationStore.getState().isSlowMotion).toBe(false);
    expect(slowButton).toHaveAttribute("aria-pressed", "false");

    await user.click(slowButton);
    expect(useSimulationStore.getState().isSlowMotion).toBe(true);
    expect(screen.getByRole("button", { name: "スロー再生" })).toHaveAttribute("aria-pressed", "true");
  });

  it("初めから底付きになる設定では、「開始」が無効になる（issue #557）", () => {
    const store = useSimulationStore.getState();
    store.setVehicle({ suspension: { ...store.vehicle.suspension, springConstant: 5000 }, body: { ...store.vehicle.body, weightKg: 5000 } });
    render(<SimulationControls />);
    expect(screen.getByRole("button", { name: "開始" })).toBeDisabled();
  });
});
