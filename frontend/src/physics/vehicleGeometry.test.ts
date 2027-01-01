import { computeEffectiveSuspension, tireSpringConstant } from "./tireModel";
import { describe, expect, it } from "vitest";
import {
  FREE_LENGTH_BASE_M,
  computeAnchorOffsetsPx,
  computeFreeLengthM,
  computeStaticState,
} from "./vehicleGeometry";
import { VEHICLE_PRESETS } from "../store/vehiclePresets";
import type { VehicleConfig } from "../types/vehicle";

const SEDAN = VEHICLE_PRESETS[0].config;
const withSuspension = (overrides: Partial<VehicleConfig["suspension"]>, weightKg = SEDAN.body.weightKg): VehicleConfig => ({
  ...SEDAN,
  body: { ...SEDAN.body, weightKg },
  suspension: { ...SEDAN.suspension, ...overrides },
});

describe("computeFreeLengthM", () => {
  it("自由長 = 基準 + バネ取り付け位置 + ストローク量", () => {
    expect(computeFreeLengthM(0, 0.05)).toBeCloseTo(FREE_LENGTH_BASE_M + 0.05, 10);
    expect(computeFreeLengthM(0.5, 0.4)).toBeCloseTo(0.95, 10);
  });

  it("既定のセダン（取り付け位置0.19m・ストローク0.25m）は、自由長0.49m", () => {
    expect(computeFreeLengthM(0.19, 0.25)).toBeCloseTo(0.49, 10);
  });

  it("5種のプリセットの自由長は、ストローク量を連動させる前と同じ（物理の結果を変えない。issue #569）", () => {
    const expected = [0.49, 0.49, 0.3, 0.68, 0.78];
    VEHICLE_PRESETS.forEach((preset, index) => {
      const { mountHeight, strokeLength } = preset.config.suspension;
      expect(computeFreeLengthM(mountHeight, strokeLength)).toBeCloseTo(expected[index], 10);
    });
  });
});

describe("computeStaticState（issue #557）", () => {
  it("ストローク量を上げると、バネが長くなり、実際の車高が上がる（issue #569）", () => {
    const short = computeStaticState(withSuspension({ strokeLength: 0.2 }));
    const long = computeStaticState(withSuspension({ strokeLength: 0.3 }));
    expect(long.freeLengthM - short.freeLengthM).toBeCloseTo(0.1, 10);
    expect(long.rideHeightM - short.rideHeightM).toBeCloseTo(0.1, 10);
  });

  it("静止時のたわみ = ばね上質量×荷重配分×重力 ÷ (2×直列のバネ定数。issue #636)", () => {
    const state = computeStaticState(SEDAN);
    // ばね上質量 1040kg、前0.55。サスペンションとタイヤを直列にしたバネ定数で割る。
    const effectiveSpring = computeEffectiveSuspension(SEDAN.suspension, SEDAN.tire).springConstant;
    expect(state.sagFrontM).toBeCloseTo((1040 * 0.55 * 9.8) / (2 * effectiveSpring), 10);
    expect(state.sagRearM).toBeCloseTo((1040 * 0.45 * 9.8) / (2 * effectiveSpring), 10);
  });

  it("実際の車高 = 自由長 − たわみ（前後の平均）", () => {
    const state = computeStaticState(SEDAN);
    expect(state.heightFrontM).toBeCloseTo(state.freeLengthM - state.sagFrontM, 10);
    expect(state.rideHeightM).toBeCloseTo((state.heightFrontM + state.heightRearM) / 2, 10);
  });

  it("取り付け位置を上げると、実際の車高が同じ量だけ上がる", () => {
    const low = computeStaticState(withSuspension({ mountHeight: 0.1 }));
    const high = computeStaticState(withSuspension({ mountHeight: 0.3 }));
    expect(high.rideHeightM - low.rideHeightM).toBeCloseTo(0.2, 10);
  });

  it("バネ定数が低いほど、車重が重いほど、たわみが大きく、車高が低い", () => {
    const base = computeStaticState(SEDAN);
    expect(computeStaticState(withSuspension({ springConstant: 15000 })).sagFrontM).toBeGreaterThan(base.sagFrontM);
    expect(computeStaticState(withSuspension({}, 2400)).rideHeightM).toBeLessThan(base.rideHeightM);
  });

  it("全プリセットは、初めから底付きにならない", () => {
    for (const preset of VEHICLE_PRESETS) {
      expect(computeStaticState(preset.config).isBottomedOutAtStart).toBe(false);
    }
  });

  it("低いバネ定数・重い車重では、初めから底付きになる", () => {
    expect(computeStaticState(withSuspension({ springConstant: 5000 }, 5000)).isBottomedOutAtStart).toBe(true);
    expect(computeStaticState(withSuspension({ strokeLength: 0.05 })).isBottomedOutAtStart).toBe(true);
  });

  it("ストロークを増やすと、初めから底付きの設定が走れるようになる", () => {
    const stiffless = { springConstant: 10000 };
    expect(computeStaticState(withSuspension({ ...stiffless, strokeLength: 0.25 })).isBottomedOutAtStart).toBe(true);
    expect(computeStaticState(withSuspension({ ...stiffless, strokeLength: 0.5 })).isBottomedOutAtStart).toBe(false);
  });
});

describe("computeStaticState: 底付き（issue #826）", () => {
  const heavySoft = withSuspension({ springConstant: 5000 });
  const heavy = { ...heavySoft, body: { ...heavySoft.body, weightKg: 10000 } };

  it("ばね定数に対して車重が重すぎると、サスペンションは、ストロークの限界で止まり、たわみは、それ以上、増えない", () => {
    const state = computeStaticState(heavy);
    const effective = computeEffectiveSuspension(heavy.suspension, heavy.tire);
    // たわみ = ストローク（サスペンション）+ 荷重をタイヤのバネだけで受けるぶん（タイヤ）。
    const tireSpring = tireSpringConstant(heavy.tire);
    const load = (front: number) => (9840 * front * 9.8) / (2 * tireSpring);
    expect(state.sagFrontM).toBeCloseTo(heavy.suspension.strokeLength + load(heavy.body.frontWeightRatio), 6);
    expect(state.isBottomedOutAtStart).toBe(true);
    expect(effective.suspensionShare).toBeGreaterThan(0);
  });

  it("どれだけ重くても、車高（取り付け点からタイヤ中心まで）は、正の値のまま。地面の下へ出ない", () => {
    const state = computeStaticState(heavy);
    expect(state.heightFrontM).toBeGreaterThan(0);
    expect(state.heightRearM).toBeGreaterThan(0);
    expect(state.rideHeightM).toBeGreaterThan(0);
  });

  it("底付きにならない設定では、今までと同じ（直列のバネで求めた、たわみ）", () => {
    const state = computeStaticState(SEDAN);
    const effective = computeEffectiveSuspension(SEDAN.suspension, SEDAN.tire);
    expect(state.sagFrontM).toBeCloseTo((1040 * 0.55 * 9.8) / (2 * effective.springConstant), 10);
  });
});

describe("computeAnchorOffsetsPx", () => {
  it("前後のたわみの差を、取り付け点の縦のずれとして吸収する（前軸のほうが沈む車は、前の取り付け点が低い）", () => {
    const offsets = computeAnchorOffsetsPx(computeStaticState(SEDAN));
    expect(offsets.front).toBeGreaterThan(0);
    expect(offsets.rear).toBeLessThan(0);
    expect(offsets.front + offsets.rear).toBeCloseTo(0, 10);
  });

  it("前後の荷重が等しければ、ずれは0", () => {
    const even = { ...SEDAN, body: { ...SEDAN.body, frontWeightRatio: 0.5 } };
    const offsets = computeAnchorOffsetsPx(computeStaticState(even));
    expect(offsets.front).toBeCloseTo(0, 10);
    expect(offsets.rear).toBeCloseTo(0, 10);
  });
});
