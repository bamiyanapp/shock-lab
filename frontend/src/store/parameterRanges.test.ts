import { describe, expect, it } from "vitest";
import { computeDamperRange } from "../physics/dampingRange";
import { PARAMETER_RANGES, sanitizeTestConditions, sanitizeVehicleConfig } from "./parameterRanges";
import { DEFAULT_TEST_CONDITIONS, DEFAULT_VEHICLE } from "./simulationStore";
import { VEHICLE_PRESETS } from "./vehiclePresets";
import { computeStaticState } from "../physics/vehicleGeometry";

describe("sanitizeVehicleConfig", () => {
  it("全プリセットは範囲内であり、値が変わらない", () => {
    for (const preset of VEHICLE_PRESETS) {
      expect(sanitizeVehicleConfig(preset.config, DEFAULT_VEHICLE)).toEqual(preset.config);
    }
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY, "1200", null, undefined])(
    "有限な数値でない値(%s)はfallbackの値になる",
    (bad) => {
      const result = sanitizeVehicleConfig({ body: { weightKg: bad } }, DEFAULT_VEHICLE);
      expect(result.body.weightKg).toBe(DEFAULT_VEHICLE.body.weightKg);
    }
  );

  it("駆動方式は3種のみ有効で、不正な値・未指定（古い共有URL）はfallbackの駆動方式になる（issue #535）", () => {
    expect(sanitizeVehicleConfig({ body: { driveType: "ff" } }, DEFAULT_VEHICLE).body.driveType).toBe("ff");
    expect(sanitizeVehicleConfig({ body: { driveType: "fr" } }, DEFAULT_VEHICLE).body.driveType).toBe("fr");
    for (const bad of ["rwd", 1, null, undefined]) {
      expect(sanitizeVehicleConfig({ body: { driveType: bad } }, DEFAULT_VEHICLE).body.driveType).toBe(
        DEFAULT_VEHICLE.body.driveType
      );
    }
    expect(sanitizeVehicleConfig({}, DEFAULT_VEHICLE).body.driveType).toBe(DEFAULT_VEHICLE.body.driveType);
  });

  it("範囲外はmin・maxへ丸める", () => {
    const result = sanitizeVehicleConfig(
      { body: { weightKg: 0 }, suspension: { springConstant: 1e9 }, tire: { diameter: -1 } },
      DEFAULT_VEHICLE
    );
    expect(result.body.weightKg).toBe(500);
    expect(result.suspension.springConstant).toBe(100000);
    expect(result.tire.diameter).toBeCloseTo(0.4);
  });

  it("タイヤの扁平率の範囲は、25〜90%。範囲外は丸め、古い共有URL（扁平率なし）は既定値になる（issue #636）", () => {
    expect(PARAMETER_RANGES.aspectRatio).toEqual({ min: 25, max: 90, step: 5 });
    const read = (aspectRatio: unknown) =>
      sanitizeVehicleConfig({ tire: { aspectRatio } }, DEFAULT_VEHICLE).tire.aspectRatio;
    expect(read(500)).toBe(90);
    expect(read(1)).toBe(25);
    expect(read(undefined)).toBe(DEFAULT_VEHICLE.tire.aspectRatio);
  });

  it("ストローク量の範囲は、0.05〜1.0 m（最大100cm。issue #639）", () => {
    expect(PARAMETER_RANGES.strokeLength).toEqual({ min: 0.05, max: 1.0, step: 0.01 });
  });

  it("車重の範囲は、500〜10000kg（最大10トン。issue #664）", () => {
    expect(PARAMETER_RANGES.weightKg).toEqual({ min: 500, max: 10000, step: 50 });
    const read = (weightKg: number) => sanitizeVehicleConfig({ body: { weightKg } }, DEFAULT_VEHICLE).body.weightKg;
    expect(read(8000)).toBe(8000);
    expect(read(30000)).toBe(10000);
  });

  it("ダンパー減衰の範囲は、100〜200000 N·s/m（最大200kN·s/m。issue #595・#639・#663）", () => {
    expect(PARAMETER_RANGES.damperCoefficient).toEqual({ min: 100, max: 200000, step: 1000 });
    // 重く・硬い車は、減衰比ζが3になる減衰係数が大きい。全体の上限（200kN·s/m）は、その外側の安全網。
    const heavyStiff = { ...DEFAULT_VEHICLE, body: { ...DEFAULT_VEHICLE.body, weightKg: 10000 }, suspension: { ...DEFAULT_VEHICLE.suspension, springConstant: 100000 } };
    const read = (damperCoefficient: number) =>
      sanitizeVehicleConfig({ ...heavyStiff, suspension: { ...heavyStiff.suspension, damperCoefficient } }, DEFAULT_VEHICLE).suspension.damperCoefficient;
    expect(read(1e9)).toBeLessThanOrEqual(200000);
    expect(read(1)).toBeGreaterThanOrEqual(100);
  });

  it("減衰係数は、減衰比ζが1〜3になる範囲へ丸める。ばね定数・車重を変えても、範囲は追従する（issue #829）", () => {
    const { min, max } = computeDamperRange(DEFAULT_VEHICLE, PARAMETER_RANGES.damperCoefficient);
    const read = (vehicle: unknown) => sanitizeVehicleConfig(vehicle, DEFAULT_VEHICLE).suspension.damperCoefficient;
    const withDamper = (damperCoefficient: number) => ({ suspension: { damperCoefficient } });
    expect(read(withDamper(min - 1000))).toBe(min);
    expect(read(withDamper(max + 1000))).toBe(max);
    expect(read(withDamper(min + 1000))).toBe(min + 1000);
    // 古い共有URL・記録の、ζが1未満の減衰係数（旧セダンの3000）は、範囲内へ丸められる。
    expect(read(withDamper(3000))).toBe(min);
    // 硬いバネでは、範囲が上へ動き、前の下限と同じ減衰係数でも、新しい下限まで持ち上がる。
    const stiff = { suspension: { springConstant: 80000, damperCoefficient: min } };
    expect(read(stiff)).toBeGreaterThan(min);
  });

  it("古い共有URLの車高（rideHeight）は、同じ釣り合いの車高になる取り付け位置へ換算して読む（issue #557）", () => {
    const legacy = { suspension: { ...DEFAULT_VEHICLE.suspension, mountHeight: undefined, rideHeight: 0.4 } };
    const result = sanitizeVehicleConfig(legacy, DEFAULT_VEHICLE);
    const state = computeStaticState(result);
    // 換算後の実際の車高は、旧車高に近い（取り付け位置を1cm刻みへ丸めるぶんの差だけ）。
    expect(Math.abs(state.rideHeightM - 0.4)).toBeLessThan(0.01);
    expect(result.suspension).not.toHaveProperty("rideHeight");
  });

  it("換算した取り付け位置が範囲外なら、範囲内へ丸める。取り付け位置が有効なら、旧車高は無視する（issue #557）", () => {
    const tooHigh = sanitizeVehicleConfig({ suspension: { rideHeight: 1.0 } }, DEFAULT_VEHICLE);
    expect(tooHigh.suspension.mountHeight).toBe(0.5);
    const tooLow = sanitizeVehicleConfig({ suspension: { rideHeight: 0.1 } }, DEFAULT_VEHICLE);
    expect(tooLow.suspension.mountHeight).toBe(0);
    const modern = sanitizeVehicleConfig({ suspension: { mountHeight: 0.2, rideHeight: 0.9 } }, DEFAULT_VEHICLE);
    expect(modern.suspension.mountHeight).toBeCloseTo(0.2, 10);
  });

  it("バネ取り付け位置は0〜0.5mへ丸める（issue #557）", () => {
    expect(sanitizeVehicleConfig({ suspension: { mountHeight: 9 } }, DEFAULT_VEHICLE).suspension.mountHeight).toBe(0.5);
    expect(sanitizeVehicleConfig({ suspension: { mountHeight: -1 } }, DEFAULT_VEHICLE).suspension.mountHeight).toBe(0);
  });

  it("入力がオブジェクトでない・欠落している場合はfallbackになり、未知のキーは捨てる", () => {
    expect(sanitizeVehicleConfig(null, DEFAULT_VEHICLE)).toEqual(DEFAULT_VEHICLE);
    expect(sanitizeVehicleConfig("x", DEFAULT_VEHICLE)).toEqual(DEFAULT_VEHICLE);
    const result = sanitizeVehicleConfig({ body: { evil: 1 } }, DEFAULT_VEHICLE);
    expect(result.body).not.toHaveProperty("evil");
  });
});

describe("sanitizeTestConditions", () => {
  it("terrainTypeが6種以外ならfallbackになる", () => {
    expect(sanitizeTestConditions({ terrainType: "x" }, DEFAULT_TEST_CONDITIONS).terrainType).toBe(
      DEFAULT_TEST_CONDITIONS.terrainType
    );
    expect(sanitizeTestConditions({ terrainType: "washboard" }, DEFAULT_TEST_CONDITIONS).terrainType).toBe(
      "washboard"
    );
  });

  it("速度は範囲内へ丸め、NaNはfallbackになる", () => {
    expect(sanitizeTestConditions({ speed: 999 }, DEFAULT_TEST_CONDITIONS).speed).toBe(30);
    expect(sanitizeTestConditions({ speed: Number.NaN }, DEFAULT_TEST_CONDITIONS).speed).toBe(
      DEFAULT_TEST_CONDITIONS.speed
    );
  });
});
