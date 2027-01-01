import { REFERENCE_ASPECT_RATIO } from "../physics/tireModel";

/**
 * タイヤの絵の比率（issue #827）。扁平率は、タイヤの側面（ゴム）の厚みを表す。外径は変えずに、
 * ホイールとゴムの比率だけを変えて描く。扁平率が低いほど、ホイールが大きく、ゴムが薄い。
 */

/** 基準の扁平率（55%）での、ホイールの半径 ÷ 外径の半径。扁平率を足す前の絵と同じ比率 */
export const REFERENCE_RIM_RATIO = 0.62;
/** ホイールの比率の下限・上限。両端（25%・90%）でも、ホイールもゴムも、見える大きさに収める */
export const MIN_RIM_RATIO = 0.4;
export const MAX_RIM_RATIO = 0.85;

/**
 * ホイールの半径 ÷ タイヤの外径の半径。ゴムの厚み（1 − 比率）を、扁平率に比例させる。
 * 基準の扁平率では、REFERENCE_RIM_RATIOになる。範囲外・非数の値も、範囲内へ収める。
 */
export function computeRimRatio(aspectRatio: number): number {
  if (!Number.isFinite(aspectRatio)) return REFERENCE_RIM_RATIO;
  const sidewall = (1 - REFERENCE_RIM_RATIO) * (aspectRatio / REFERENCE_ASPECT_RATIO);
  return Math.min(MAX_RIM_RATIO, Math.max(MIN_RIM_RATIO, 1 - sidewall));
}
