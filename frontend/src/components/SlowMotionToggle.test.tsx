import { describe, expect, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SlowMotionToggle } from "./SlowMotionToggle";
import { useSimulationStore } from "../store/simulationStore";

// スロー再生トグル（issue #60）。操作ボタン欄とフルスクリーンHUDの両方で
// 使うため、aria-pressedとストアのisSlowMotionが連動することを固定する
describe("SlowMotionToggle", () => {
  beforeEach(() => {
    useSimulationStore.getState().reset();
  });

  it("初期状態は未押下で、クリックでスロー再生が有効になる", async () => {
    const user = userEvent.setup();
    render(<SlowMotionToggle />);
    const button = screen.getByRole("button", { name: "スロー再生" });
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(useSimulationStore.getState().isSlowMotion).toBe(false);

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(useSimulationStore.getState().isSlowMotion).toBe(true);
  });

  it("もう一度クリックすると通常速度へ戻る", async () => {
    const user = userEvent.setup();
    useSimulationStore.getState().setSlowMotion(true);
    render(<SlowMotionToggle />);
    const button = screen.getByRole("button", { name: "スロー再生" });
    expect(button).toHaveAttribute("aria-pressed", "true");

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(useSimulationStore.getState().isSlowMotion).toBe(false);
  });
});
