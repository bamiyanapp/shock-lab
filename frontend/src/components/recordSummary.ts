import type { BestRecord } from "../store/bestRecords";
import { CUSTOM_PRESET_ID, VEHICLE_PRESETS, findMatchingPresetId } from "../store/vehiclePresets";

const KMH_PER_MS = 3.6;

/** 記録の一覧に出す、設定の要約。車種（プリセット名、または「カスタム」）と、最高速度(km/h) */
export function summarizeRecordSetting(record: BestRecord): string {
  const presetId = findMatchingPresetId(record.vehicle);
  const vehicleLabel =
    presetId === CUSTOM_PRESET_ID
      ? "カスタム"
      : (VEHICLE_PRESETS.find((preset) => preset.id === presetId)?.label ?? "カスタム");
  return `${vehicleLabel} / 最高速度 ${(record.testConditions.speed * KMH_PER_MS).toFixed(0)} km/h`;
}
