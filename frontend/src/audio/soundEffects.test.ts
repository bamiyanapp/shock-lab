import { describe, expect, it, vi, beforeEach } from "vitest";
import { clickSound } from "./soundEffects";
import { useSimulationStore } from "../store/simulationStore";

describe("soundEffects", () => {
  beforeEach(() => {
    useSimulationStore.getState().reset();
    useSimulationStore.getState().setMuted(false);
  });

  it("plays the underlying audio element when not muted", () => {
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);

    clickSound.play();

    expect(playSpy).toHaveBeenCalledTimes(1);
    playSpy.mockRestore();
  });

  it("does not play the underlying audio element when muted (issue #53)", () => {
    useSimulationStore.getState().setMuted(true);
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);

    clickSound.play();

    expect(playSpy).not.toHaveBeenCalled();
    playSpy.mockRestore();
  });

  it("unlocks shock/success silently, even when muted (issue #53)", async () => {
    // hasUnlockedNonInteractiveSoundsはモジュール内フラグのため、未アンロックの
    // 状態から始めるにはモジュールを読み直す必要がある
    vi.resetModules();
    const mutedAtPlay: boolean[] = [];
    const elements: HTMLMediaElement[] = [];
    const playSpy = vi
      .spyOn(HTMLMediaElement.prototype, "play")
      .mockImplementation(function (this: HTMLMediaElement) {
        mutedAtPlay.push(this.muted);
        elements.push(this);
        return Promise.resolve();
      });
    const pauseSpy = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    try {
      const freshStore = await import("../store/simulationStore");
      freshStore.useSimulationStore.getState().setMuted(true);
      const fresh = await import("./soundEffects");
      fresh.unlockNonInteractiveSoundEffects();
      // アンロック再生の完了（停止・ミュート復元）まで待つ
      await Promise.resolve();
      await Promise.resolve();

      // shock/successの2要素が、どちらもミュート状態で再生され、後で復元される
      expect(playSpy).toHaveBeenCalledTimes(2);
      expect(mutedAtPlay).toEqual([true, true]);
      expect(pauseSpy).toHaveBeenCalledTimes(2);
      expect(elements.every((element) => element.muted === false)).toBe(true);
    } finally {
      playSpy.mockRestore();
      pauseSpy.mockRestore();
      vi.resetModules();
    }
  });
});
