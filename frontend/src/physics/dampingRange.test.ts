import { describe, expect, it } from "vitest";
import {
  DAMPING_RATIO_MAX,
  DAMPING_RATIO_MIN,
  computeDampingRatio,
  computeDamperRange,
} from "./dampingRange";
import { VEHICLE_PRESETS } from "../store/vehiclePresets";
import type { VehicleConfig } from "../types/vehicle";

const SEDAN = VEHICLE_PRESETS[0].config;
const BOUNDS = { min: 100, max: 200000, step: 1000 };
const withChanges = (
  suspension: Partial<VehicleConfig["suspension"]> = {},
  body: Partial<VehicleConfig["body"]> = {},
  tire: Partial<VehicleConfig["tire"]> = {}
): VehicleConfig => ({
  body: { ...SEDAN.body, ...body },
  suspension: { ...SEDAN.suspension, ...suspension },
  tire: { ...SEDAN.tire, ...tire },
});

describe("computeDamperRange（減衰比ζが1〜3になる、減衰係数の範囲。issue #829）", () => {
  it("下限は、ζ=1、上限は、ζ=3に近い（1kN·s/m刻みの丸めのぶんだけ、内側）", () => {
    const { min, max } = computeDamperRange(SEDAN, BOUNDS);
    const at = (damperCoefficient: number) => computeDampingRatio(withChanges({ damperCoefficient }));
    expect(at(min)).toBeGreaterThanOrEqual(DAMPING_RATIO_MIN);
    expect(at(min)).toBeLessThan(DAMPING_RATIO_MIN + 0.2);
    expect(at(max)).toBeLessThanOrEqual(DAMPING_RATIO_MAX);
    expect(at(max)).toBeGreaterThan(DAMPING_RATIO_MAX - 0.2);
    expect(min % 1000).toBe(0);
    expect(max % 1000).toBe(0);
  });

  it("ばね定数を上げると、範囲が上がる。車重を上げても、上がる", () => {
    const base = computeDamperRange(SEDAN, BOUNDS);
    const stiff = computeDamperRange(withChanges({ springConstant: 60000 }), BOUNDS);
    const heavy = computeDamperRange(withChanges({}, { weightKg: 2400 }), BOUNDS);
    expect(stiff.min).toBeGreaterThan(base.min);
    expect(stiff.max).toBeGreaterThan(base.max);
    expect(heavy.min).toBeGreaterThan(base.min);
    expect(heavy.max).toBeGreaterThan(base.max);
  });

  it("扁平率を変えても、範囲の両端は、ζが1と3に収まる", () => {
    for (const aspectRatio of [25, 55, 90]) {
      const config = withChanges({}, {}, { aspectRatio });
      const { min, max } = computeDamperRange(config, BOUNDS);
      const at = (damperCoefficient: number) => computeDampingRatio({ ...config, suspension: { ...config.suspension, damperCoefficient } });
      expect(at(min)).toBeGreaterThanOrEqual(DAMPING_RATIO_MIN - 1e-9);
      expect(at(max)).toBeLessThanOrEqual(DAMPING_RATIO_MAX + 1e-9);
    }
  });

  it("どんな設定でも、min ≦ max で、全体の範囲（100〜200000）の内側に収まる", () => {
    for (const springConstant of [5000, 30000, 100000]) {
      for (const weightKg of [500, 1200, 10000]) {
        for (const aspectRatio of [25, 90]) {
          const { min, max } = computeDamperRange(withChanges({ springConstant }, { weightKg }, { aspectRatio }), BOUNDS);
          expect(min).toBeGreaterThanOrEqual(BOUNDS.min);
          expect(max).toBeLessThanOrEqual(BOUNDS.max);
          expect(min).toBeLessThanOrEqual(max);
        }
      }
    }
  });

  it("減衰係数の範囲を、全体の上限に頭打ちにする（ζが3に届かない重い・硬い設定）", () => {
    const { max } = computeDamperRange(withChanges({ springConstant: 100000 }, { weightKg: 10000 }), BOUNDS);
    expect(max).toBeLessThanOrEqual(BOUNDS.max);
  });
});

describe("プリセットの減衰係数（issue #829）", () => {
  it("全プリセットは、減衰比が1〜3に入る", () => {
    for (const preset of VEHICLE_PRESETS) {
      const ratio = computeDampingRatio(preset.config);
      expect(ratio, preset.label).toBeGreaterThanOrEqual(DAMPING_RATIO_MIN);
      expect(ratio, preset.label).toBeLessThanOrEqual(DAMPING_RATIO_MAX);
    }
  });

  it("全プリセットの減衰係数は、計算した範囲の内側に入る", () => {
    for (const preset of VEHICLE_PRESETS) {
      const { min, max } = computeDamperRange(preset.config, BOUNDS);
      expect(preset.config.suspension.damperCoefficient, preset.label).toBeGreaterThanOrEqual(min);
      expect(preset.config.suspension.damperCoefficient, preset.label).toBeLessThanOrEqual(max);
    }
  });
});
