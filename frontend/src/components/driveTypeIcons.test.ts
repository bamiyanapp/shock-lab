import { describe, expect, it } from "vitest";
import { isDrivenWheelGrounded } from "../physics/driveControl";
import type { DriveType } from "../types/vehicle";
import { DRIVEN_WHEELS, DRIVE_TYPE_LABELS } from "./driveTypeIcons";

const DRIVE_TYPES: DriveType[] = ["awd", "ff", "fr"];

// イラストの駆動輪の色付け（DRIVEN_WHEELS）が、物理側の駆動判定
// （isDrivenWheelGrounded）とずれないことを固定する（issue #552）
describe("driveTypeIcons", () => {
  it("駆動輪の表示が物理側の判定と全ての接地パターンで一致する", () => {
    for (const driveType of DRIVE_TYPES) {
      for (const isFrontWheelGrounded of [true, false]) {
        for (const isRearWheelGrounded of [true, false]) {
          const shownAsDrivenAndGrounded =
            (DRIVEN_WHEELS[driveType].front && isFrontWheelGrounded) ||
            (DRIVEN_WHEELS[driveType].rear && isRearWheelGrounded);
          expect(
            isDrivenWheelGrounded({ isFrontWheelGrounded, isRearWheelGrounded, chassisAngle: 0, driveType })
          ).toBe(shownAsDrivenAndGrounded);
        }
      }
    }
  });

  it("全ての駆動方式に空でない表示名があり、重複しない", () => {
    const labels = DRIVE_TYPES.map((driveType) => DRIVE_TYPE_LABELS[driveType]);
    for (const label of labels) expect(label.trim()).not.toBe("");
    expect(new Set(labels).size).toBe(labels.length);
  });

  it("駆動輪が1つも無い駆動方式は無い", () => {
    for (const driveType of DRIVE_TYPES) {
      expect(DRIVEN_WHEELS[driveType].front || DRIVEN_WHEELS[driveType].rear).toBe(true);
    }
  });
});
