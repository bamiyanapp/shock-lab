import { describe, expect, it, beforeEach } from "vitest";
import { useSimulationStore } from "./simulationStore";
import type { SimulationResult } from "./simulationStore";
import { BEST_RECORDS_STORAGE_KEY, loadBestRecords, saveBestRecords } from "./bestRecords";

describe("useSimulationStore", () => {
  beforeEach(() => {
    window.localStorage.clear();
    useSimulationStore.getState().reset();
  });

  it("merges partial vehicle updates without discarding other fields", () => {
    const before = useSimulationStore.getState().vehicle;
    useSimulationStore.getState().setVehicle({ body: { ...before.body, weightKg: 2000 } });

    const after = useSimulationStore.getState().vehicle;
    expect(after.body.weightKg).toBe(2000);
    expect(after.body.wheelbase).toBe(before.body.wheelbase);
    // 車重を変えると、ダンパー減衰の範囲（減衰比ζが1〜3）が動く。減衰係数以外は、そのまま（issue #829）。
    expect({ ...after.suspension, damperCoefficient: 0 }).toEqual({ ...before.suspension, damperCoefficient: 0 });
    expect(after.suspension.damperCoefficient).toBeGreaterThanOrEqual(before.suspension.damperCoefficient);
  });

  it("appends history samples and caps them at 3000 entries (10Hz x 5 minutes)", () => {
    const metrics = useSimulationStore.getState().metrics;
    for (let i = 0; i < 3050; i += 1) {
      useSimulationStore.getState().setMetrics(
        { ...metrics, speed: i },
        { timeSec: i / 10, distanceM: i, verticalG: 0, frontStroke: 0, rearStroke: 0, isBottomedOut: false }
      );
    }

    const { metricsHistory, metrics: current } = useSimulationStore.getState();
    expect(metricsHistory).toHaveLength(3000);
    expect(current.speed).toBe(3049);
    expect(metricsHistory[0].distanceM).toBe(50);
    expect(metricsHistory[metricsHistory.length - 1].distanceM).toBe(3049);
  });

  it("updates only the current metrics when no history sample is given", () => {
    const metrics = useSimulationStore.getState().metrics;
    useSimulationStore.getState().setMetrics({ ...metrics, speed: 7 });
    expect(useSimulationStore.getState().metrics.speed).toBe(7);
    expect(useSimulationStore.getState().metricsHistory).toHaveLength(0);
  });

  const result = {
    outcome: "goal" as const,
    rank: "A" as const,
    maxImpact: 2.5,
    bottomOutCount: 1,
    averageAbsVerticalG: 0.4,
    elapsedSeconds: 12.3,
    distanceMeters: 190,
  };
  const phase = () => useSimulationStore.getState().phase;

  describe("走行状態の遷移（issue #443）", () => {
    it("idle → running → paused → running → finished", () => {
      const store = useSimulationStore.getState();
      expect(phase()).toBe("idle");
      store.startRun();
      expect(phase()).toBe("running");
      store.pauseRun();
      expect(phase()).toBe("paused");
      store.resumeRun();
      expect(phase()).toBe("running");
      store.finishRun(result);
      expect(phase()).toBe("finished");
      expect(useSimulationStore.getState().result).toEqual(result);
    });

    it("許可されない遷移は無視する（idleで再開、pausedで開始、終了後の一時停止）", () => {
      const store = useSimulationStore.getState();
      store.resumeRun();
      expect(phase()).toBe("idle");
      store.finishRun(result);
      expect(phase()).toBe("idle");
      store.startRun();
      store.pauseRun();
      store.startRun();
      expect(phase()).toBe("paused");
    });

    it("最初から: paused/finished → running。runTokenが進み、メトリクス・履歴・resultが初期化される", () => {
      const store = useSimulationStore.getState();
      store.startRun();
      store.setMetrics({ ...useSimulationStore.getState().metrics, speed: 5, bottomOutCount: 3 });
      store.finishRun(result);
      const before = useSimulationStore.getState().runToken;

      useSimulationStore.getState().restartRun();
      const after = useSimulationStore.getState();
      expect(after.phase).toBe("running");
      expect(after.runToken).toBe(before + 1);
      expect(after.result).toBeNull();
      expect(after.metricsHistory).toHaveLength(0);
      expect(after.metrics.bottomOutCount).toBe(0);
    });

    it("running中にsetVehicleを呼ぶとidleに戻り、履歴・結果が空になりrunTokenが進む", () => {
      const store = useSimulationStore.getState();
      store.startRun();
      store.setMetrics({ ...useSimulationStore.getState().metrics, speed: 5 });
      const before = useSimulationStore.getState().runToken;

      useSimulationStore.getState().setVehicle({ body: { ...useSimulationStore.getState().vehicle.body, weightKg: 2000 } });
      const after = useSimulationStore.getState();
      expect(after.phase).toBe("idle");
      expect(after.metricsHistory).toHaveLength(0);
      expect(after.result).toBeNull();
      expect(after.runToken).toBe(before + 1);
    });

    it("一時停止中・終了後にsetTestConditionsを呼んでもidleに戻る", () => {
      const store = useSimulationStore.getState();
      store.startRun();
      store.pauseRun();
      useSimulationStore.getState().setTestConditions({ speed: 20 });
      expect(phase()).toBe("idle");

      useSimulationStore.getState().startRun();
      useSimulationStore.getState().finishRun(result);
      useSimulationStore.getState().setTestConditions({ terrainType: "washboard" });
      expect(phase()).toBe("idle");
      expect(useSimulationStore.getState().result).toBeNull();
    });

    it("resetでidleと初期状態に戻る", () => {
      useSimulationStore.getState().startRun();
      useSimulationStore.getState().finishRun(result);
      useSimulationStore.getState().reset();
      expect(phase()).toBe("idle");
      expect(useSimulationStore.getState().result).toBeNull();
    });
  });

  it("初めから底付きになる設定（低いバネ定数・重い車重）では、開始できない（issue #557）", () => {
    const store = useSimulationStore.getState();
    store.setVehicle({ suspension: { ...store.vehicle.suspension, springConstant: 5000 }, body: { ...store.vehicle.body, weightKg: 5000 } });

    useSimulationStore.getState().startRun();
    expect(useSimulationStore.getState().phase).toBe("idle");

    // 設定を直すと、開始できる。
    useSimulationStore.getState().reset();
    useSimulationStore.getState().startRun();
    expect(useSimulationStore.getState().phase).toBe("running");
  });

  describe("路面ごとの最速記録（issue #764）", () => {
    const goal = (elapsedSeconds: number): SimulationResult => ({
      outcome: "goal",
      rank: "A",
      elapsedSeconds,
      distanceMeters: 325,
      maxImpact: 1,
      bottomOutCount: 0,
      averageAbsVerticalG: 0.1,
    });
    const finishWith = (result: SimulationResult) => {
      const store = useSimulationStore.getState();
      if (store.phase !== "running") {
        if (store.phase !== "idle") store.restartRun();
        else store.startRun();
      }
      useSimulationStore.getState().finishRun(result);
    };

    it("ゴールすると、その路面の記録として、設定と一緒に残り、端末へ保存される", () => {
      useSimulationStore.getState().setTestConditions({ terrainType: "flat", speed: 25 });
      finishWith(goal(14.2));
      const state = useSimulationStore.getState();
      expect(state.isNewBestRecord).toBe(true);
      expect(state.bestRecords.flat?.elapsedSeconds).toBeCloseTo(14.2, 5);
      expect(state.bestRecords.flat?.testConditions).toEqual({ terrainType: "flat", speed: 25 });
      expect(state.bestRecords.flat?.vehicle).toEqual(state.vehicle);
      expect(loadBestRecords().flat?.elapsedSeconds).toBeCloseTo(14.2, 5);
    });

    it("遅いタイムでは更新せず、速いタイムでは更新する", () => {
      useSimulationStore.getState().setTestConditions({ terrainType: "flat" });
      finishWith(goal(14));
      finishWith(goal(15));
      expect(useSimulationStore.getState().isNewBestRecord).toBe(false);
      expect(useSimulationStore.getState().bestRecords.flat?.elapsedSeconds).toBeCloseTo(14, 5);
      finishWith(goal(13));
      expect(useSimulationStore.getState().isNewBestRecord).toBe(true);
      expect(useSimulationStore.getState().bestRecords.flat?.elapsedSeconds).toBeCloseTo(13, 5);
    });

    it("別タブで保存された記録を、ゴール時の保存で消さない（issue #794）", () => {
      // 手元のストアが知らない記録が、保存済みにある状態を作る。
      const store = useSimulationStore.getState();
      saveBestRecords({
        jumpRamp: {
          elapsedSeconds: 30,
          recordedAt: "2026-12-25T00:00:00.000Z",
          vehicle: store.vehicle,
          testConditions: { terrainType: "jumpRamp", speed: 20 },
        },
      });
      useSimulationStore.getState().setTestConditions({ terrainType: "flat" });
      finishWith(goal(14));
      expect(loadBestRecords().jumpRamp?.elapsedSeconds).toBe(30);
      expect(loadBestRecords().flat?.elapsedSeconds).toBeCloseTo(14, 5);
      expect(useSimulationStore.getState().bestRecords.jumpRamp?.elapsedSeconds).toBe(30);
    });

    it("初期化しても、保存済みの最速記録は消えない（issue #794）", () => {
      useSimulationStore.getState().setTestConditions({ terrainType: "flat" });
      finishWith(goal(14));
      useSimulationStore.getState().reset();
      expect(useSimulationStore.getState().bestRecords.flat?.elapsedSeconds).toBeCloseTo(14, 5);
      expect(loadBestRecords().flat?.elapsedSeconds).toBeCloseTo(14, 5);
    });

    it("リタイアは、記録しない", () => {
      finishWith({ ...goal(5), outcome: "retire", rank: null, retireReason: "overturned" });
      expect(useSimulationStore.getState().bestRecords).toEqual({});
      expect(window.localStorage.getItem(BEST_RECORDS_STORAGE_KEY)).toBeNull();
    });

    it("applyBestRecordは、保存した設定を読み込み、走行を未開始へ戻す。記録が無い路面では、何もしない", () => {
      const store = useSimulationStore.getState();
      store.setVehicle({ body: { ...store.vehicle.body, weightKg: 1500 } });
      store.setTestConditions({ terrainType: "jumpRamp", speed: 18 });
      finishWith(goal(33));
      const recorded = useSimulationStore.getState().vehicle;

      // 設定を変えてから、記録を呼び出す
      useSimulationStore.getState().setVehicle({ body: { ...recorded.body, weightKg: 1000 } });
      useSimulationStore.getState().setTestConditions({ terrainType: "flat", speed: 5 });
      useSimulationStore.getState().applyBestRecord("jumpRamp");
      const state = useSimulationStore.getState();
      expect(state.vehicle).toEqual(recorded);
      expect(state.testConditions).toEqual({ terrainType: "jumpRamp", speed: 18 });
      expect(state.phase).toBe("idle");
      expect(state.result).toBeNull();

      const before = useSimulationStore.getState();
      useSimulationStore.getState().applyBestRecord("washboard");
      expect(useSimulationStore.getState().vehicle).toBe(before.vehicle);
    });
  });
});
