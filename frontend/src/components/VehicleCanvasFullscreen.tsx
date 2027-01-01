import { useSimulationStore } from "../store/simulationStore";
import { msToKmh } from "../physics/units";
import { MuteToggle } from "./MuteToggle";
import { SlowMotionToggle } from "./SlowMotionToggle";

// iPhoneでタップしやすいよう、ボタンは44px四方以上にする。
const HUD_BUTTON_STYLE = { minWidth: 44, minHeight: 44 } as const;
const HUD_TEXT_STYLE = {
  color: "#f8fafc",
  textShadow: "0 0 3px #000",
  fontSize: 14,
  lineHeight: 1.4,
  pointerEvents: "none",
} as const;
// 縦持ちでは回転したcanvasのレイアウト上の箱がHUDの位置に重なり、後から描画されるcanvasが
// タップを奪うため、HUDをcanvasより前面に置く（モバイルE2Eで検出）。
const HUD_Z_INDEX = 1;

// 閉じるボタン（✕）は一時停止と同じ意味（走行状態をpausedにする）を持たせ、専用の状態を
// 増やさず走行状態のみを表示モードの判定に使う。
export function CloseFullscreenButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      className="btn btn-light"
      style={HUD_BUTTON_STYLE}
      aria-label="フルスクリーンを閉じる"
      onClick={onClose}
    >
      ✕
    </button>
  );
}

// フルスクリーン中に重ねて表示する情報と操作（issue #443）。左上に速度・上下G・底付き回数、
// 右上にスロー再生・ミュートと一時停止（✕）を置く。
export function FullscreenHud({ onPause, showControls = true }: { onPause: () => void; showControls?: boolean }) {
  const metrics = useSimulationStore((state) => state.metrics);
  // 経過時間は、履歴（10Hz）の最後のサンプルから読む。サンプルが無い（開始直後）は0秒（issue #632）。
  const elapsedSec = useSimulationStore((state) => state.metricsHistory.at(-1)?.timeSec ?? 0);

  return (
    <>
      <div style={{ position: "absolute", top: 0, left: 0, margin: 8, zIndex: HUD_Z_INDEX, ...HUD_TEXT_STYLE }}>
        <div>タイム: {elapsedSec.toFixed(1)} 秒</div>
        <div>速度: {msToKmh(metrics.speed).toFixed(0)} km/h</div>
        <div>上下G: {metrics.verticalG.toFixed(2)} G</div>
        <div>底付き: {metrics.bottomOutCount} 回</div>
      </div>
      {showControls && (
        <div className="d-flex gap-2" style={{ position: "absolute", top: 0, right: 0, margin: 8, zIndex: HUD_Z_INDEX }}>
          <SlowMotionToggle className="btn btn-light" style={HUD_BUTTON_STYLE} />
          <MuteToggle className="btn btn-light" style={HUD_BUTTON_STYLE} />
          <CloseFullscreenButton onClose={onPause} />
        </div>
      )}
    </>
  );
}
