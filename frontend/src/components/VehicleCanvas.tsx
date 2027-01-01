import { useEffect, useRef } from "react";
import Matter from "matter-js";
import { SimulationSession, GROUND_Y } from "../physics/simulationSession";
import { STEP_MS, SLOW_MOTION_SPEED, advancePlayback } from "../physics/playback";
import { computeCameraShakeX } from "../physics/impactEffects";
import { GOAL_LINE_X_PX, createPreviewObstacles } from "../physics/terrain";
import { useSimulationStore } from "../store/simulationStore";
import { shockSound, successSound } from "../audio/soundEffects";
import { startEngineSound, stopEngineSound, setEngineSoundSpeed } from "../audio/engineSound";
import { selectEngineProfile } from "../audio/engineSoundParams";
import {
  drawGoalLine,
  drawBackground,
  drawTerrain,
  drawDustParticles,
  drawSuspensionSprings,
  drawStatusOverlays,
  getFullscreenWrapperStyle,
} from "./vehicleCanvasRendering";
import { drawVehicle } from "./vehicleDrawing";
import { getCanvasStyle } from "./canvasLayout";
import { useIsPortrait } from "../hooks/useIsPortrait";
import { usePauseWhenHidden } from "../hooks/usePauseWhenHidden";
import { FullscreenHud } from "./VehicleCanvasFullscreen";

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 400;

export function VehicleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isRunning = useSimulationStore((state) => state.phase === "running");
  const runToken = useSimulationStore((state) => state.runToken);
  const isPortrait = useIsPortrait();
  // 横画面で再生中のときだけ、フルスクリーンにする。縦画面では、プレビューの位置でそのまま再生する（issue #666）。
  const isFullscreen = isRunning && !isPortrait;
  usePauseWhenHidden();

  const engineRef = useRef<Matter.Engine | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // 構築に使う車両・路面はここで読む。設定の変更はストアがrunTokenを進めることで再構築を起こす。
    const { vehicle, testConditions } = useSimulationStore.getState();
    const session = new SimulationSession({
      vehicle,
      terrainType: testConditions.terrainType,
      getSpeed: () => useSimulationStore.getState().testConditions.speed,
    });
    const { engine } = session;
    engineRef.current = engine;
    const render = Matter.Render.create({
      canvas: canvasRef.current,
      engine,
      options: { width: CANVAS_WIDTH, height: CANVAS_HEIGHT, wireframes: false, background: "#0f172a" },
    });
    const { chassis, frontWheel, rearWheel } = session.bodies;

    // 車体・タイヤは自前で描くため、Matter.jsの既定描画（矩形・円）は隠す。
    chassis.render.visible = false;
    frontWheel.render.visible = false;
    rearWheel.render.visible = false;

    // セッションの1tick結果を、ストア・効果音へ橋渡しする。
    const handleAfterUpdate = () => {
      const { metrics, sample, speedMetersPerSecond, events } = session.afterUpdate();
      setEngineSoundSpeed(speedMetersPerSecond, Math.abs(metrics.verticalG));
      // ストアへの反映は10Hz（履歴のサンプルが確定したtickのみ）。底付き・ゴール等のイベントと
      // canvasの描画はセッションから直接読むため、発生tickで即時に処理できる。
      if (sample) useSimulationStore.getState().setMetrics(metrics, sample);
      for (const event of events) {
        if (event.type === "bottomOut") {
          shockSound.play();
        } else {
          // ゴールのみ成功音を鳴らす。リタイア時は鳴らさない。
          if (event.type === "goal") successSound.play();
          useSimulationStore.getState().finishRun(event.result);
        }
      }
    };
    Matter.Events.on(engine, "afterUpdate", handleAfterUpdate);

    // カメラを車体に追従させ、背景（木・家）が後方へ流れて見えるようにする
    render.options.hasBounds = true;
    const handleBeforeRender = () => {
      const cameraX = Math.max(chassis.position.x, CANVAS_WIDTH / 2);
      // 大きな上下Gを検知した間だけ、カメラを左右に微振動させる（計算は impactEffects.ts）。
      const shakeOffsetX = computeCameraShakeX(session.latestMetrics.verticalG);
      render.bounds.min.x = cameraX - CANVAS_WIDTH / 2 + shakeOffsetX;
      render.bounds.max.x = cameraX + CANVAS_WIDTH / 2 + shakeOffsetX;
      render.bounds.min.y = 0;
      render.bounds.max.y = CANVAS_HEIGHT;
    };
    Matter.Events.on(render, "beforeRender", handleBeforeRender);

    // 待機中は、実際の地形の最初の障害物が約25m先で見えないため、選んだ路面のサンプルを車の前方へ見せる
    // （issue #551）。路面を変えると、ストアが走行を作り直し、このeffectがやり直されてサンプルも切り替わる。
    const previewObstacles = createPreviewObstacles(testConditions.terrainType, GROUND_Y);

    const handleAfterRender = () => {
      const context = render.context;
      const offsetX = render.bounds.min.x;
      context.save();
      drawBackground(context, session.parallaxLayers, session.scenery, offsetX, CANVAS_WIDTH, GROUND_Y);
      drawTerrain(context, session.terrainBodies, offsetX, CANVAS_WIDTH, GROUND_Y);
      if (useSimulationStore.getState().phase === "idle") drawTerrain(context, previewObstacles, offsetX, CANVAS_WIDTH, GROUND_Y);
      drawDustParticles(context, session.dustParticles, offsetX, CANVAS_WIDTH);

      const goalScreenX = GOAL_LINE_X_PX - offsetX;
      if (goalScreenX > -20 && goalScreenX < CANVAS_WIDTH + 20) {
        drawGoalLine(context, goalScreenX, GROUND_Y);
      }

      drawVehicle(context, {
        chassis,
        frontWheel,
        rearWheel,
        frontArmPx: session.suspensions.front.armPx,
        rearArmPx: session.suspensions.rear.armPx,
        wheelRadiusPx: session.wheelRadiusPx,
        aspectRatio: vehicle.tire.aspectRatio,
        offsetX,
      });
      context.restore();

      drawSuspensionSprings(context, session.suspensions.front, session.suspensions.rear, offsetX);
      drawStatusOverlays(
        context,
        CANVAS_WIDTH,
        CANVAS_HEIGHT,
        session.latestMetrics.isBottomedOut,
        session.hasReachedGoal
      );
    };
    Matter.Events.on(render, "afterRender", handleAfterRender);

    // 物理の進行は、下の[isRunning, runToken]のeffectに一本化する（ここでも進めると二重になり2倍速になる。issue #616）。
    Matter.Render.run(render);

    return () => {
      Matter.Events.off(engine, "afterUpdate", handleAfterUpdate);
      Matter.Events.off(render, "beforeRender", handleBeforeRender);
      Matter.Events.off(render, "afterRender", handleAfterRender);
      Matter.Render.stop(render);
      session.dispose();
      engineRef.current = null;
    };
  }, [runToken]);

  // 物理は固定ステップ(1/60秒)で進める。スロー再生（issue #60）ではtickの刻みを
  // 変えず、実行頻度だけを下げるため、Matter.Runnerではなく自前のループで進める
  // （timeScaleで刻みを変えると、駆動・メトリクス・走破タイムの前提が崩れる）。
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine || !isRunning) {
      stopEngineSound();
      return;
    }

    startEngineSound(selectEngineProfile(useSimulationStore.getState().vehicle));
    let frameRequestId = 0;
    let lastTimeMs: number | null = null;
    let remainderMs = 0;
    const onFrame = (timeMs: number) => {
      frameRequestId = requestAnimationFrame(onFrame);
      if (lastTimeMs === null) {
        lastTimeMs = timeMs;
        return;
      }
      const speed = useSimulationStore.getState().isSlowMotion ? SLOW_MOTION_SPEED : 1;
      const advance = advancePlayback(remainderMs, timeMs - lastTimeMs, speed);
      lastTimeMs = timeMs;
      remainderMs = advance.remainderMs;
      for (let step = 0; step < advance.steps; step += 1) {
        // ゴール・リタイアで終了したら、同じフレームの残りのtickは進めない
        if (useSimulationStore.getState().phase !== "running") break;
        Matter.Engine.update(engine, STEP_MS);
      }
    };
    frameRequestId = requestAnimationFrame(onFrame);

    return () => {
      cancelAnimationFrame(frameRequestId);
      stopEngineSound();
    };
  }, [isRunning, runToken]);

  // フルスクリーン表示中はEscキーで一時停止（閉じるボタンと同じ操作）できるようにする。
  useEffect(() => {
    if (!isRunning) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") useSimulationStore.getState().pauseRun();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isRunning]);

  // canvas要素自体は常に同じ位置・同じラッパーの子として描画し続ける（isRunningの
  // 変化でcanvasごとマウント解除・再マウントされると、初回のuseEffectで
  // Matter.Render.create()に渡したcanvas要素がDOMから外れ、以後描画が反映されなく
  // なるため）。フルスクリーン表示自体の設計はVehicleCanvasFullscreen.tsx参照。
  return (
    <div style={getFullscreenWrapperStyle(isFullscreen) ?? { position: "relative" }}>
      {isRunning && (
        <FullscreenHud showControls={isFullscreen} onPause={() => useSimulationStore.getState().pauseRun()} />
      )}
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        role="img"
        aria-label="車両走行シミュレーション"
        data-testid="vehicle-canvas"
        style={getCanvasStyle(isFullscreen)}
      />
    </div>
  );
}
