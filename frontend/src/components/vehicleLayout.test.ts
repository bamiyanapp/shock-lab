import { describe, expect, it } from "vitest";
import { ARCH_RADIUS_RATIO, computeGroundClearancePx, computeVehicleLayout } from "./vehicleLayout";

// issue #509・#513: 絵の寸法は物理の取り付け位置とタイヤ半径から導き、
// 絵と物理がずれないようにする。その不変条件を固定する。
describe("computeVehicleLayout", () => {
  it("アーチ頂点がバネ取り付け位置（y=0）に来る", () => {
    const layout = computeVehicleLayout(120, -120, 30);
    expect(layout.archRadius).toBeCloseTo(30 * ARCH_RADIUS_RATIO);
    expect(layout.archCenterY - layout.archRadius).toBeCloseTo(0);
    expect(layout.floorY).toBeCloseTo(layout.archCenterY);
  });

  it("アーチ中心xは前後の取り付け位置と一致する", () => {
    const layout = computeVehicleLayout(140, -100, 25);
    expect(layout.frontArchX).toBe(140);
    expect(layout.rearArchX).toBe(-100);
    expect(layout.bodyFrontX).toBeGreaterThan(layout.frontArchX);
    expect(layout.bodyRearX).toBeLessThan(layout.rearArchX);
  });

  it("キャビンは車体の前後端の内側に収まり、上面より上にある", () => {
    const layout = computeVehicleLayout(120, -120, 30);
    expect(layout.cabinFrontX).toBeLessThan(layout.bodyFrontX);
    expect(layout.cabinRearX).toBeGreaterThan(layout.bodyRearX);
    expect(layout.cabinRearX).toBeLessThan(layout.cabinFrontX);
    expect(layout.cabinTopY).toBeLessThan(layout.hullTopY);
    expect(layout.hullTopY).toBeLessThan(0);
  });

  it("タイヤ半径に比例して寸法が拡大する", () => {
    const small = computeVehicleLayout(120, -120, 20);
    const large = computeVehicleLayout(120, -120, 40);
    expect(large.archRadius).toBeCloseTo(small.archRadius * 2);
    expect(large.floorY).toBeCloseTo(small.floorY * 2);
  });
});

describe("computeGroundClearancePx", () => {
  it("車高からアーチ半径とタイヤ半径の差を引いた値になる", () => {
    // 車高0.4m・タイヤ径0.6m（半径0.3m）なら地上高は約0.34m（vehicleLayout.tsの定義）
    expect(computeGroundClearancePx(0.4, 0.3)).toBeCloseTo(0.34);
  });

  it("車高が高いほど地上高も高くなる", () => {
    expect(computeGroundClearancePx(50, 30)).toBeGreaterThan(computeGroundClearancePx(40, 30));
  });
});
