import { describe, expect, it, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MuteToggle } from "./MuteToggle";
import { useSimulationStore } from "../store/simulationStore";

// エンジン音への反映はaudio/engineSound.test.tsで検証済みのため、
// ここでは呼び出しの有無だけを見る
const applyEngineSoundMuted = vi.fn();
vi.mock("../audio/engineSound", () => ({
  applyEngineSoundMuted: () => applyEngineSoundMuted(),
}));

// ミュートトグル（issue #53）。aria-pressed・アイコン・ストアのisMutedと、
// エンジン音への反映呼び出しが連動することを固定する
describe("MuteToggle", () => {
  beforeEach(() => {
    useSimulationStore.getState().reset();
    applyEngineSoundMuted.mockClear();
  });

  it("初期状態は未押下で、クリックでミュートになる", async () => {
    const user = userEvent.setup();
    render(<MuteToggle />);
    const button = screen.getByRole("button", { name: "ミュート" });
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(button.textContent).toBe("🔊");

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button.textContent).toBe("🔇");
    expect(useSimulationStore.getState().isMuted).toBe(true);
    expect(applyEngineSoundMuted).toHaveBeenCalledTimes(1);
  });

  it("もう一度クリックするとミュートが解除される", async () => {
    const user = userEvent.setup();
    useSimulationStore.getState().setMuted(true);
    render(<MuteToggle />);
    const button = screen.getByRole("button", { name: "ミュート" });
    expect(button).toHaveAttribute("aria-pressed", "true");

    await user.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(useSimulationStore.getState().isMuted).toBe(false);
    expect(applyEngineSoundMuted).toHaveBeenCalledTimes(1);
  });
});
