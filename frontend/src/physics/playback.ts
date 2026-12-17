import { STEPS_PER_SECOND } from "./units";

/** 物理の1tickの長さ(ms)。再生速度によらず、tickの刻みは変えない（issue #60） */
export const STEP_MS = 1000 / STEPS_PER_SECOND;

/** スロー再生の倍率（issue #60） */
export const SLOW_MOTION_SPEED = 0.25;

// 1フレームで進める実時間の上限(ms)。タブの切り替え等で間が空いたときに、
// 一度に大量のtickを回して固まらないよう抑える（バックグラウンド化では一時停止する）。
const MAX_FRAME_MS = 100;

export interface PlaybackAdvance {
  /** このフレームで実行する物理tickの数 */
  steps: number;
  /** 次のフレームへ持ち越す、シミュレーション時間の端数(ms) */
  remainderMs: number;
}

/**
 * 実時間の経過(frameMs)に再生速度(speed)を掛けてシミュレーション時間へ換算し、
 * 固定ステップ(STEP_MS)で何tick進めるかを決める。
 *
 * `engine.timing.timeScale`でtick自体の長さを変えると、駆動制御・メトリクスが前提にする
 * 「1tick = 1/60秒」が崩れ、走破タイムや結果も変わってしまう。そのため、tickの刻みは
 * 保ったまま、tickを実行する頻度だけを下げる（スロー再生では4フレームに1tick）。
 * 結果として、同じ条件の走行は再生速度によらず同じ結果になる。
 */
export function advancePlayback(remainderMs: number, frameMs: number, speed: number): PlaybackAdvance {
  const clampedFrameMs = Math.min(Math.max(frameMs, 0), MAX_FRAME_MS);
  const accumulatedMs = remainderMs + clampedFrameMs * speed;
  const steps = Math.floor(accumulatedMs / STEP_MS);
  return { steps, remainderMs: accumulatedMs - steps * STEP_MS };
}
