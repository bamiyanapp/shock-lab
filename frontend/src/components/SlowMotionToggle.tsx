import type { CSSProperties } from "react";
import { useSimulationStore } from "../store/simulationStore";

// スロー再生（0.25倍）のトグル（issue #60）。サスペンションの縮み・戻りを、
// じっくり観察するために使う。操作ボタン欄とフルスクリーン中のHUDの両方で使う。
export function SlowMotionToggle({
  className = "btn btn-outline-secondary",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  const isSlowMotion = useSimulationStore((state) => state.isSlowMotion);
  const setSlowMotion = useSimulationStore((state) => state.setSlowMotion);

  return (
    <button
      type="button"
      className={className}
      style={style}
      aria-label="スロー再生"
      aria-pressed={isSlowMotion}
      onClick={() => setSlowMotion(!isSlowMotion)}
    >
      スロー
    </button>
  );
}
