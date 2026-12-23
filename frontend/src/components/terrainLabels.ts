import type { TerrainType } from "../types/vehicle";

/** 路面の表示名。路面の選択・記録の一覧で共通に使う */
export const TERRAIN_LABELS: Record<TerrainType, string> = {
  flat: "平坦路",
  smallBump: "小さい段差",
  largeBump: "大きい段差",
  hugeSpeedBump: "巨大スピードバンプ",
  washboard: "洗濯板（波状路）",
  jumpRamp: "ジャンプ台",
};
