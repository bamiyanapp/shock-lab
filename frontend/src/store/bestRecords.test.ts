import { afterEach, describe, expect, it, vi } from "vitest";
import {
  BEST_RECORDS_STORAGE_KEY,
  loadBestRecords,
  mergeBestRecords,
  parseBestRecords,
  requestPersistentStorage,
  saveBestRecords,
  serializeBestRecords,
  updateBestRecords,
  type BestRecord,
} from "./bestRecords";
import { VEHICLE_PRESETS } from "./vehiclePresets";

const SEDAN = VEHICLE_PRESETS[0].config;

function record(terrainType: BestRecord["testConditions"]["terrainType"], elapsedSeconds: number): BestRecord {
  return {
    elapsedSeconds,
    recordedAt: "2026-12-23T00:00:00.000Z",
    vehicle: SEDAN,
    testConditions: { speed: 20, terrainType },
  };
}

describe("updateBestRecords（issue #764）", () => {
  it("その路面に記録が無ければ、記録する", () => {
    const { records, isNewBest } = updateBestRecords({}, record("flat", 12));
    expect(isNewBest).toBe(true);
    expect(records.flat?.elapsedSeconds).toBe(12);
  });

  it("より速いときだけ置き換える。遅いタイムと、同じタイムは置き換えない", () => {
    const first = updateBestRecords({}, record("flat", 12)).records;
    expect(updateBestRecords(first, record("flat", 11)).isNewBest).toBe(true);
    expect(updateBestRecords(first, record("flat", 13)).isNewBest).toBe(false);
    const same = updateBestRecords(first, record("flat", 12));
    expect(same.isNewBest).toBe(false);
    expect(same.records).toBe(first);
  });

  it("路面ごとに、別々に残る", () => {
    const first = updateBestRecords({}, record("flat", 12)).records;
    const { records } = updateBestRecords(first, record("jumpRamp", 30));
    expect(records.flat?.elapsedSeconds).toBe(12);
    expect(records.jumpRamp?.elapsedSeconds).toBe(30);
  });
});

describe("parseBestRecords（保存データの検証）", () => {
  it("保存したものを、そのまま読み戻せる", () => {
    const records = updateBestRecords({}, record("largeBump", 25.5)).records;
    expect(parseBestRecords(serializeBestRecords(records))).toEqual(records);
  });

  it("無い・壊れたJSON・形が違う・読めない版は、空の記録として扱う", () => {
    expect(parseBestRecords(null)).toEqual({});
    expect(parseBestRecords("{broken")).toEqual({});
    expect(parseBestRecords("[]")).toEqual({});
    expect(parseBestRecords(JSON.stringify({ version: 999, records: { flat: record("flat", 5) } }))).toEqual({});
    expect(parseBestRecords(JSON.stringify({ version: 1, records: "x" }))).toEqual({});
  });

  it("壊れた1件は捨て、ほかの路面は残す。範囲外の設定は、範囲内へ丸める", () => {
    const text = JSON.stringify({
      version: 1,
      records: {
        flat: { ...record("flat", 10), vehicle: { body: { weightKg: 99999999 } } },
        smallBump: { elapsedSeconds: "速い" },
        largeBump: { ...record("largeBump", -3) },
        unknownTerrain: record("flat", 1),
      },
    });
    const records = parseBestRecords(text);
    expect(Object.keys(records)).toEqual(["flat"]);
    expect(records.flat?.vehicle.body.weightKg).toBe(10000);
  });

  it("試験条件の路面がずれていても、記録のキーの路面に合わせる", () => {
    const text = JSON.stringify({ version: 1, records: { flat: record("jumpRamp", 10) } });
    expect(parseBestRecords(text).flat?.testConditions.terrainType).toBe("flat");
  });
});

describe("loadBestRecords・saveBestRecords（localStorage）", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it("保存して、読み込める", () => {
    const records = updateBestRecords({}, record("washboard", 40)).records;
    saveBestRecords(records);
    expect(window.localStorage.getItem(BEST_RECORDS_STORAGE_KEY)).not.toBeNull();
    expect(loadBestRecords()).toEqual(records);
  });

  it("localStorageが使えなくても、例外を投げない（読むと空、保存は無視）", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("denied");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    expect(loadBestRecords()).toEqual({});
    expect(() => saveBestRecords({})).not.toThrow();
  });
});

describe("mergeBestRecords（issue #794）", () => {
  it("路面ごとに速い方を残し、片方にしか無い路面も残す", () => {
    const saved = { flat: record("flat", 12), jumpRamp: record("jumpRamp", 30) };
    const current = { flat: record("flat", 13), washboard: record("washboard", 40) };
    const merged = mergeBestRecords(saved, current);
    expect(merged.flat?.elapsedSeconds).toBe(12);
    expect(merged.jumpRamp?.elapsedSeconds).toBe(30);
    expect(merged.washboard?.elapsedSeconds).toBe(40);
    expect(mergeBestRecords(current, saved).flat?.elapsedSeconds).toBe(12);
  });

  it("同じタイムは、先に渡した方（保存済み）を残す", () => {
    const saved = { flat: record("flat", 12) };
    expect(mergeBestRecords(saved, { flat: record("flat", 12) }).flat).toBe(saved.flat);
  });
});

describe("requestPersistentStorage（issue #794）", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(window.navigator, "storage");
  });

  function mockStorage(isPersisted: boolean) {
    const persist = vi.fn().mockResolvedValue(true);
    Object.defineProperty(window.navigator, "storage", {
      value: { persisted: vi.fn().mockResolvedValue(isPersisted), persist },
      configurable: true,
    });
    return persist;
  }

  it("永続化されていなければ、ブラウザへ永続化を求める", async () => {
    const persist = mockStorage(false);
    requestPersistentStorage();
    await vi.waitFor(() => expect(persist).toHaveBeenCalledTimes(1));
  });

  it("既に永続化されていれば、求め直さない", async () => {
    const persist = mockStorage(true);
    requestPersistentStorage();
    await Promise.resolve();
    await Promise.resolve();
    expect(persist).not.toHaveBeenCalled();
  });

  it("求める手段が無い環境でも、例外を投げない", () => {
    expect(() => requestPersistentStorage()).not.toThrow();
  });
});
