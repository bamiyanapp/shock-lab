import type { TerrainType, TestConditions, VehicleConfig } from "../types/vehicle";
import { TERRAIN_TYPES, sanitizeTestConditions, sanitizeVehicleConfig } from "./parameterRanges";
import { VEHICLE_PRESETS } from "./vehiclePresets";

/**
 * 路面ごとの最速記録（issue #764）。ゴールした走行の走破タイムが、その路面で最速のとき、端末（localStorage）へ
 * 残す。再現に必要な、車両の設定と試験条件も一緒に残す。サーバーは持たない（この端末だけの記録）。
 */
export interface BestRecord {
  /** 走破タイム(秒) */
  elapsedSeconds: number;
  /** 記録した日時（ISO 8601） */
  recordedAt: string;
  vehicle: VehicleConfig;
  /** 試験条件。terrainTypeは、記録の路面と同じ */
  testConditions: TestConditions;
}

export type BestRecords = Partial<Record<TerrainType, BestRecord>>;

export const BEST_RECORDS_STORAGE_KEY = "shock-lab:best-records";
/** 保存形式の版。形式を変えたときは上げる。読めない版は、空の記録として扱う */
const STORAGE_VERSION = 1;

const FALLBACK_VEHICLE: VehicleConfig = VEHICLE_PRESETS[0].config;

function isRecordObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

/** 保存された1件を検証して整える。壊れていればnull */
function sanitizeRecord(terrainType: TerrainType, value: unknown): BestRecord | null {
  if (!isRecordObject(value)) return null;
  const { elapsedSeconds, recordedAt } = value;
  if (typeof elapsedSeconds !== "number" || !Number.isFinite(elapsedSeconds) || elapsedSeconds <= 0) return null;
  const vehicle = sanitizeVehicleConfig(value.vehicle, FALLBACK_VEHICLE);
  // 路面は、記録のキーで決まる。試験条件の路面がずれていても、キーに合わせる。
  const testConditions = {
    ...sanitizeTestConditions(value.testConditions, { speed: 10, terrainType }),
    terrainType,
  };
  return {
    elapsedSeconds,
    recordedAt: typeof recordedAt === "string" ? recordedAt : "",
    vehicle,
    testConditions,
  };
}

/** 保存された文字列から記録を読む。無い・壊れている・読めない版のときは、空の記録を返す（例外を投げない） */
export function parseBestRecords(text: string | null): BestRecords {
  if (!text) return {};
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return {};
  }
  if (!isRecordObject(data) || data.version !== STORAGE_VERSION || !isRecordObject(data.records)) return {};
  const records: BestRecords = {};
  for (const terrainType of TERRAIN_TYPES) {
    const record = sanitizeRecord(terrainType, data.records[terrainType]);
    if (record) records[terrainType] = record;
  }
  return records;
}

export function serializeBestRecords(records: BestRecords): string {
  return JSON.stringify({ version: STORAGE_VERSION, records });
}

/**
 * ゴールした走行を、記録へ反映する純粋関数。その路面に記録が無い、または、より速いときだけ置き換える。
 * 同じタイムは、置き換えない（先に出した記録を残す）。
 */
export function updateBestRecords(
  records: BestRecords,
  candidate: BestRecord
): { records: BestRecords; isNewBest: boolean } {
  const terrainType = candidate.testConditions.terrainType;
  const current = records[terrainType];
  if (current && current.elapsedSeconds <= candidate.elapsedSeconds) return { records, isNewBest: false };
  return { records: { ...records, [terrainType]: candidate }, isNewBest: true };
}

/** localStorageを返す。使えない環境（プライベートブラウズ・アクセス拒否）ではnull */
function getStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function loadBestRecords(): BestRecords {
  try {
    return parseBestRecords(getStorage()?.getItem(BEST_RECORDS_STORAGE_KEY) ?? null);
  } catch {
    return {};
  }
}

/** 記録を保存する。保存できなくても、例外を投げない（記録が残らないだけで、アプリは動く） */
export function saveBestRecords(records: BestRecords): void {
  try {
    getStorage()?.setItem(BEST_RECORDS_STORAGE_KEY, serializeBestRecords(records));
  } catch {
    // 容量超過・保存の禁止など。記録が残らないだけで、致命的ではない
  }
}
