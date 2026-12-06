import Matter from "matter-js";
import type { SuspensionParams, TireParams } from "../types/vehicle";
import { tireDamperCoefficient, tireSpringConstant } from "./tireModel";
import { NEWTON_TO_MATTER_FORCE, PIXELS_PER_METER, STEPS_PER_SECOND } from "./units";
import { computeFreeLengthM } from "./vehicleGeometry";

// スライダー値は1輪あたり。2Dの1軸は左右2輪ぶんなので2倍する。
const WHEELS_PER_AXLE = 2;
const STEP_SECONDS = 1 / STEPS_PER_SECOND;

/**
 * 1軸ぶんのサスペンション。Matter.Constraintのstiffness/dampingではなく、バネ・ダンパーの
 * 力[N]を毎tick明示的に加える（physics-model.md参照）。
 * タイヤは車体ローカルの下方向（axis）にだけ動き、圧縮量がストローク値になる。
 */
export class SuspensionAxle {
  readonly chassis: Matter.Body;
  readonly wheel: Matter.Body;
  /** 車体の重心からアンカーまでの水平距離(px)。前軸は正、後軸は負 */
  readonly armPx: number;
  /** 取り付け点の、車体の重心からの縦のずれ(px。車体の下向きが正)。前後のたわみの差を吸収する */
  readonly anchorOffsetPx: number;
  private readonly restLengthPx: number;
  private readonly strokeM: number;
  private readonly springN: number;
  private readonly damperNs: number;
  private readonly tireSpringN: number;
  private readonly tireDamperNs: number;
  /**
   * タイヤの縮み[m]。サスペンションと直列のため、全体の縮みのうち、タイヤが受け持つぶん。
   * ストローク = 全体の縮み − タイヤの縮み（issue #636・#651）。最初のtickで、静止時の釣り合いの値にする。
   */
  private tireDeflectionM = 0;
  private isTireDeflectionInitialized = false;

  constructor(
    chassis: Matter.Body,
    wheel: Matter.Body,
    armPx: number,
    params: SuspensionParams,
    tire: TireParams,
    anchorOffsetPx = 0
  ) {
    this.chassis = chassis;
    this.wheel = wheel;
    this.armPx = armPx;
    this.anchorOffsetPx = anchorOffsetPx;
    // 圧縮量の基準は、バネの自由長（荷重ゼロの長さ）。静止時は、荷重のぶん縮んだ状態になる（issue #557）。
    this.restLengthPx = computeFreeLengthM(params.mountHeight, params.strokeLength) * PIXELS_PER_METER;
    this.strokeM = params.strokeLength;
    this.springN = WHEELS_PER_AXLE * params.springConstant;
    this.damperNs = WHEELS_PER_AXLE * params.damperCoefficient;
    this.tireSpringN = WHEELS_PER_AXLE * tireSpringConstant(tire);
    this.tireDamperNs = WHEELS_PER_AXLE * tireDamperCoefficient(tire);
  }

  /** 車体の向きから求めた、軸方向（下向き）と、それに垂直な方向の単位ベクトル */
  private basis() {
    const angle = this.chassis.angle;
    return {
      axis: { x: -Math.sin(angle), y: Math.cos(angle) },
      perp: { x: Math.cos(angle), y: Math.sin(angle) },
    };
  }

  /** 車体の重心から取り付け点までのベクトル（px）。水平方向の腕＋縦のずれ */
  private anchorArm() {
    const { axis, perp } = this.basis();
    return {
      x: perp.x * this.armPx + axis.x * this.anchorOffsetPx,
      y: perp.y * this.armPx + axis.y * this.anchorOffsetPx,
    };
  }

  private anchor() {
    const arm = this.anchorArm();
    return { x: this.chassis.position.x + arm.x, y: this.chassis.position.y + arm.y };
  }

  private anchorVelocity() {
    // 車体の並進速度＋回転による速度（ω × r）。単位はpx/step。
    // body.velocityは衝突解決後に更新されないため、位置の差分から求める。
    const arm = this.anchorArm();
    const omega = Matter.Body.getAngularVelocity(this.chassis);
    const velocity = Matter.Body.getVelocity(this.chassis);
    return {
      x: velocity.x - omega * arm.y,
      y: velocity.y + omega * arm.x,
    };
  }

  /** ストローク[m]。縮むと正。タイヤの縮みを除いた、サスペンションの縮み */
  getCompression(): number {
    return this.getTotalCompression() - this.tireDeflectionM;
  }

  /** タイヤとサスペンションを合わせた、全体の縮み[m]。バネの力は、これで決まる */
  private getTotalCompression(): number {
    const { axis } = this.basis();
    const anchor = this.anchor();
    const length = (this.wheel.position.x - anchor.x) * axis.x + (this.wheel.position.y - anchor.y) * axis.y;
    return (this.restLengthPx - length) / PIXELS_PER_METER;
  }

  /** ストロークの使用率。0で自由長、1でストロークを使い切った（底付きの限界）。描画用（issue #520） */
  getCompressionRatio(): number {
    return this.strokeM > 0 ? this.getCompression() / this.strokeM : 0;
  }

  /** 描画用。バネの上端（車体のアンカー）と下端（タイヤ中心）のワールド座標 */
  getSpringEnds(): { top: { x: number; y: number }; bottom: { x: number; y: number } } {
    return { top: this.anchor(), bottom: { x: this.wheel.position.x, y: this.wheel.position.y } };
  }

  /**
   * サスペンション（バネ・ダンパー）と、タイヤ（バネ・ダンパー）を直列につないだ、伝わる力[N]を求める（issue #651）。
   * 2つは同じ力を伝え、縮みが足し合わさる。タイヤの縮みをδとすると、つり合いは、
   *   バネ×(全体の縮み−δ) + 減衰×(全体の縮む速さ−δの速さ) = タイヤのバネ×δ + タイヤの減衰×δの速さ
   * これをδの速さについて解き、陰解法（後退オイラー）でδを進める。減衰が大きくても発散しない。
   * 減衰が大きいと、サスペンションは動かない固い部品に近づき、縮みの変化はタイヤだけが受け持つ。
   * 減衰係数を単純に直列合成すると、小さいほう（タイヤ）に引きずられ、大きな減衰が効かなくなる。
   */
  private solveTransmittedForceN(totalCompressionM: number, compressionSpeed: number): number {
    if (!this.isTireDeflectionInitialized) {
      // 静止時の釣り合い: タイヤの縮み = バネ ÷ (バネ + タイヤのバネ) × 全体の縮み
      this.tireDeflectionM = (this.springN / (this.springN + this.tireSpringN)) * totalCompressionM;
      this.isTireDeflectionInitialized = true;
    }
    const dampers = this.damperNs + this.tireDamperNs;
    const drive = (this.springN * totalCompressionM + this.damperNs * compressionSpeed) / dampers;
    const next =
      (this.tireDeflectionM + STEP_SECONDS * drive) /
      (1 + (STEP_SECONDS * (this.springN + this.tireSpringN)) / dampers);
    const tireSpeed = (next - this.tireDeflectionM) / STEP_SECONDS;
    this.tireDeflectionM = next;
    return this.tireSpringN * next + this.tireDamperNs * tireSpeed;
  }

  /** beforeUpdateで呼ぶ。バネ・ダンパーの力を車体のアンカー点とタイヤへ加える */
  applyForces(): void {
    const { axis } = this.basis();
    const anchor = this.anchor();
    const compression = this.getTotalCompression();
    const anchorVelocity = this.anchorVelocity();
    // 圧縮速度[m/s]（1px/step = 1m/s）。縮む向きが正。
    const wheelVelocity = Matter.Body.getVelocity(this.wheel);
    const compressionSpeed =
      -((wheelVelocity.x - anchorVelocity.x) * axis.x + (wheelVelocity.y - anchorVelocity.y) * axis.y);
    const forceN = this.solveTransmittedForceN(compression, compressionSpeed);
    const force = forceN * NEWTON_TO_MATTER_FORCE;
    Matter.Body.applyForce(this.chassis, anchor, { x: -axis.x * force, y: -axis.y * force });
    Matter.Body.applyForce(this.wheel, this.wheel.position, { x: axis.x * force, y: axis.y * force });
  }

  /** afterUpdateで呼ぶ。ストローク制限（バンプストップ）と横方向の拘束を適用する */
  constrain(): void {
    const { axis, perp } = this.basis();
    const anchor = this.anchor();
    const anchorVelocity = this.anchorVelocity();
    const relX = this.wheel.position.x - anchor.x;
    const relY = this.wheel.position.y - anchor.y;
    const length = relX * axis.x + relY * axis.y;
    const lateral = relX * perp.x + relY * perp.y;

    // 軸方向: 圧縮量が±strokeを超えたら限界位置へ戻す
    const compressionM = (this.restLengthPx - length) / PIXELS_PER_METER;
    // サスペンションのストローク（全体の縮み−タイヤの縮み）が、±strokeを超えないようにする。
    const tireM = this.tireDeflectionM;
    const clampedCompressionM = Math.max(tireM - this.strokeM, Math.min(tireM + this.strokeM, compressionM));
    const targetLength = this.restLengthPx - clampedCompressionM * PIXELS_PER_METER;
    const axialShift = targetLength - length;
    const wheelVelocity = Matter.Body.getVelocity(this.wheel);
    const wheelVelocityRelative = { x: wheelVelocity.x - anchorVelocity.x, y: wheelVelocity.y - anchorVelocity.y };
    let axialVelocity = wheelVelocityRelative.x * axis.x + wheelVelocityRelative.y * axis.y;
    // 限界を超えようとしていた向きの相対速度のみ0にする（バンプストップは非弾性）
    if (compressionM !== clampedCompressionM) {
      const movingOutward = compressionM > 0 ? axialVelocity < 0 : axialVelocity > 0;
      if (movingOutward) axialVelocity = 0;
    }
    // 横方向: アンカーの横速度へ合わせ、位置のずれを0にする
    const lateralVelocity = 0;

    // 速度（位置の差分）を保ったまま位置だけをずらす（setPositionの既定動作）。
    Matter.Body.setPosition(this.wheel, {
      x: this.wheel.position.x + axis.x * axialShift - perp.x * lateral,
      y: this.wheel.position.y + axis.y * axialShift - perp.y * lateral,
    });
    Matter.Body.setVelocity(this.wheel, {
      x: anchorVelocity.x + axis.x * axialVelocity + perp.x * lateralVelocity,
      y: anchorVelocity.y + axis.y * axialVelocity + perp.y * lateralVelocity,
    });
  }
}
