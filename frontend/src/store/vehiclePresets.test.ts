import { describe, expect, it } from "vitest";
import { PARAMETER_RANGES, sanitizeVehicleConfig } from "./parameterRanges";
import { VEHICLE_PRESETS } from "./vehiclePresets";

// プリセット（shock-lab#51）は目安値だが、スライダーの範囲外だと
// 選んだ瞬間に値が丸められて表示と食い違う。範囲内であることを固定する。
describe("VEHICLE_PRESETS", () => {
  it("idが重複せず、ラベルがある", () => {
    const ids = VEHICLE_PRESETS.map((preset) => preset.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const preset of VEHICLE_PRESETS) {
      expect(preset.label.length).toBeGreaterThan(0);
    }
  });

  it("全ての数値がスライダーの範囲内にある", () => {
    for (const preset of VEHICLE_PRESETS) {
      const values = { ...preset.config.body, ...preset.config.suspension, ...preset.config.tire };
      for (const [key, value] of Object.entries(values)) {
        if (typeof value !== "number") continue;
        const range = PARAMETER_RANGES[key as keyof typeof PARAMETER_RANGES];
        expect(range, `${preset.id}.${key}`).toBeDefined();
        expect(value, `${preset.id}.${key}`).toBeGreaterThanOrEqual(range.min);
        expect(value, `${preset.id}.${key}`).toBeLessThanOrEqual(range.max);
      }
    }
  });

  it("sanitizeVehicleConfigを通しても値が変わらない（共有URLで丸められない）", () => {
    const fallback = VEHICLE_PRESETS[0].config;
    for (const preset of VEHICLE_PRESETS) {
      expect(sanitizeVehicleConfig(preset.config, fallback)).toEqual(preset.config);
    }
  });

  it("直感的な違い（軽自動車は軽く、トラックは重くて硬い）が保たれている", () => {
    const byId = Object.fromEntries(VEHICLE_PRESETS.map((preset) => [preset.id, preset.config]));
    const weights = VEHICLE_PRESETS.map((preset) => preset.config.body.weightKg);
    expect(byId["kei-car"].body.weightKg).toBe(Math.min(...weights));
    expect(byId.truck.body.weightKg).toBe(Math.max(...weights));
    expect(byId.truck.suspension.springConstant).toBeGreaterThan(byId.sedan.suspension.springConstant);
    expect(byId["sports-car"].body.centerOfGravityHeight).toBeLessThan(byId.suv.body.centerOfGravityHeight);
  });
});
