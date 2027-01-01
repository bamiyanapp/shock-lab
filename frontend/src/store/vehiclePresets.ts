import type { VehicleConfig } from "../types/vehicle";

export interface VehiclePreset {
  id: string;
  label: string;
  config: VehicleConfig;
}

// 減衰係数は、減衰比ζが約1.2になる値（ζ=1〜3の範囲の、下寄り。issue #829）。
// 各プリセットの数値は「軽自動車は軽くて柔らかい」「トラックは重くて硬く跳ねやすい」といった
// 直感的な違いが体感できることを優先した目安値であり、実車の実測値ではない。
export const VEHICLE_PRESETS: VehiclePreset[] = [
  {
    id: "sedan",
    label: "セダン（標準）",
    config: {
      body: { weightKg: 1200, powerKw: 90, frontWeightRatio: 0.55, centerOfGravityHeight: 0.5, wheelbase: 2.5, driveType: "awd" },
      suspension: { springConstant: 30000, damperCoefficient: 8200, strokeLength: 0.25, mountHeight: 0.19 },
      tire: { diameter: 0.6, stiffness: 200000, aspectRatio: 55 },
    },
  },
  {
    id: "kei-car",
    label: "軽自動車",
    config: {
      body: { weightKg: 800, powerKw: 47, frontWeightRatio: 0.6, centerOfGravityHeight: 0.55, wheelbase: 2.2, driveType: "ff" },
      suspension: { springConstant: 18000, damperCoefficient: 5000, strokeLength: 0.26, mountHeight: 0.18 },
      tire: { diameter: 0.55, stiffness: 150000, aspectRatio: 65 },
    },
  },
  {
    id: "sports-car",
    label: "スポーツカー",
    config: {
      body: { weightKg: 1400, powerKw: 200, frontWeightRatio: 0.5, centerOfGravityHeight: 0.35, wheelbase: 2.6, driveType: "fr" },
      suspension: { springConstant: 60000, damperCoefficient: 13100, strokeLength: 0.18, mountHeight: 0.07 },
      tire: { diameter: 0.65, stiffness: 250000, aspectRatio: 40 },
    },
  },
  {
    id: "suv",
    label: "SUV",
    config: {
      body: { weightKg: 2200, powerKw: 140, frontWeightRatio: 0.5, centerOfGravityHeight: 0.7, wheelbase: 2.9, driveType: "awd" },
      suspension: { springConstant: 40000, damperCoefficient: 14500, strokeLength: 0.33, mountHeight: 0.3 },
      tire: { diameter: 0.75, stiffness: 220000, aspectRatio: 65 },
    },
  },
  {
    id: "truck",
    label: "トラック",
    config: {
      body: { weightKg: 8000, powerKw: 300, frontWeightRatio: 0.45, centerOfGravityHeight: 0.9, wheelbase: 4.2, driveType: "awd" },
      suspension: { springConstant: 100000, damperCoefficient: 56300, strokeLength: 0.34, mountHeight: 0.39 },
      tire: { diameter: 1, stiffness: 350000, aspectRatio: 80 },
    },
  },
];

/** 「カスタム」を表すプリセットID（どのプリセットとも一致しない設定） */
export const CUSTOM_PRESET_ID = "custom";

/**
 * 現在の車両設定がいずれかのプリセットと全項目一致するときはそのIDを、一致しなければ
 * 「カスタム」を返す（スライダー変更後・共有URL読み込み後も表示が実態と一致するように）。
 */
export function findMatchingPresetId(vehicle: VehicleConfig): string {
  const serialized = JSON.stringify(vehicle);
  const match = VEHICLE_PRESETS.find((preset) => JSON.stringify(preset.config) === serialized);
  return match?.id ?? CUSTOM_PRESET_ID;
}
