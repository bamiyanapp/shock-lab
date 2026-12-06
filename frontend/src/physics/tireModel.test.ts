import { describe, expect, it, vi } from "vitest";
import {
  REFERENCE_ASPECT_RATIO,
  computeEffectiveSuspension,
  tireDamperCoefficient,
  tireSpringConstant,
} from "./tireModel";
import { VEHICLE_PRESETS } from "../store/vehiclePresets";
import { SimulationSession } from "./simulationSession";
import type { TireParams } from "../types/vehicle";

// 数千tickの物理計算を含み、カバレッジ計測（計装）下では既定の5秒を超えるため延ばす。
vi.setConfig({ testTimeout: 60_000 });

const SEDAN = VEHICLE_PRESETS[0].config;
const tire = (aspectRatio: number): TireParams => ({ ...SEDAN.tire, aspectRatio });

describe("タイヤの衝撃吸収（issue #636）", () => {
  it("基準の扁平率では、タイヤのバネ定数は、タイヤ剛性に等しい", () => {
    expect(tireSpringConstant(tire(REFERENCE_ASPECT_RATIO))).toBeCloseTo(SEDAN.tire.stiffness, 6);
  });

  it("扁平率が高いほど、タイヤは柔らかく、減衰は大きい", () => {
    expect(tireSpringConstant(tire(80))).toBeLessThan(tireSpringConstant(tire(30)));
    expect(tireDamperCoefficient(tire(80)) / tireSpringConstant(tire(80))).toBeGreaterThan(
      tireDamperCoefficient(tire(30)) / tireSpringConstant(tire(30))
    );
  });

  it("直列にしたバネは、どちらよりも柔らかい。タイヤが柔らかいほど、サスペンションの受け持ちが減る", () => {
    const low = computeEffectiveSuspension(SEDAN.suspension, tire(30));
    const high = computeEffectiveSuspension(SEDAN.suspension, tire(80));
    expect(high.springConstant).toBeLessThan(low.springConstant);
    expect(low.springConstant).toBeLessThan(SEDAN.suspension.springConstant);
    expect(high.suspensionShare).toBeLessThan(low.suspensionShare);
    expect(high.suspensionShare).toBeGreaterThan(0);
    expect(low.suspensionShare).toBeLessThan(1);
  });

  it("硬いサスペンションでは、扁平率が高いほど、小さなバンプでの最大衝撃が小さい（走って確かめる）", () => {
    // 柔らかいサスペンションでは、サスペンションが衝撃をほぼ吸収し、タイヤの差は小さい。硬いと、差が出る。
    const stiffSuspension = { ...SEDAN.suspension, springConstant: 100000, damperCoefficient: 10000 };
    const totalMaxImpactWith = (aspectRatio: number) => {
      let total = 0;
      for (const speed of [8, 12, 16, 20]) {
        const vehicle = { ...SEDAN, suspension: stiffSuspension, tire: tire(aspectRatio) };
        const session = new SimulationSession({ vehicle, terrainType: "smallBump", getSpeed: () => speed, random: () => 0.5 });
        let result: { maxImpact: number } | null = null;
        for (let i = 0; i < 4000 && !result; i += 1) {
          const goal = session.stepForTest().events.find((event) => event.type === "goal");
          if (goal?.type === "goal") result = goal.result;
        }
        session.dispose();
        total += result?.maxImpact ?? Number.NaN;
      }
      return total;
    };
    expect(totalMaxImpactWith(90)).toBeLessThan(totalMaxImpactWith(25));
  });
});
