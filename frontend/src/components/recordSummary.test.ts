import { describe, expect, it } from "vitest";
import { summarizeRecordSetting } from "./recordSummary";
import { VEHICLE_PRESETS } from "../store/vehiclePresets";
import type { BestRecord } from "../store/bestRecords";

const base = (vehicle: BestRecord["vehicle"], speed: number): BestRecord => ({
  elapsedSeconds: 10,
  recordedAt: "",
  vehicle,
  testConditions: { terrainType: "flat", speed },
});

describe("summarizeRecordSetting（issue #764）", () => {
  it("プリセットと一致する設定は、車種名と最高速度(km/h)を出す", () => {
    const truck = VEHICLE_PRESETS.find((preset) => preset.id === "truck")!;
    expect(summarizeRecordSetting(base(truck.config, 20))).toBe(`${truck.label} / 最高速度 72 km/h`);
  });

  it("どのプリセットとも違う設定は、「カスタム」と出す", () => {
    const custom = { ...VEHICLE_PRESETS[0].config, body: { ...VEHICLE_PRESETS[0].config.body, weightKg: 1234 } };
    expect(summarizeRecordSetting(base(custom, 10))).toBe("カスタム / 最高速度 36 km/h");
  });
});
