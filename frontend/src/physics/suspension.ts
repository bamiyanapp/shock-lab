import Matter from "matter-js";
import type { SuspensionParams, TireParams } from "../types/vehicle";
import { tireDamperCoefficient, tireSpringConstant } from "./tireModel";
import { GRAVITY_MS2, NEWTON_TO_MATTER_FORCE, PIXELS_PER_METER, STEPS_PER_SECOND } from "./units";
import { computeFreeLengthM } from "./vehicleGeometry";

// スライダー値は1輪あたり。2Dの1軸は左右2輪ぶんなので2倍する。
const WHEELS_PER_AXLE = 2;
const STEP_SECONDS = 1 / STEPS_PER_SECOND;
/** ダンパーの力の上限（その軸が支える荷重の何倍か）。これを超える速い動きでは、力が増えない */
const DAMPER_MAX_FORCE_G = 1.5;
/** 戻る向きの上限の余裕（最も縮んだときのばねの力と荷重の合計の何倍か） */
const DAMPER_REBOUND_MARGIN = 2;
/** タイヤのバネの力を求めるときの、縮みの上限(m)。これを超えても、力は増えない */
const MAX_TIRE_FORCE_DEFLECTION_M = 0.3;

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
  /** ダンパーの力の上限[N]。実車の逃がし弁（ブローオフ）の近似。速い動きでは、力が頭打ちになる（issue #657） */
  private readonly damperMaxForceN: number;
  /** 戻る向き（伸びる向き）の、ダンパーの力の上限[N]。縮む向きより大きい。実車も、戻る向きの減衰を大きくする */
  private readonly damperReboundMaxForceN: number;
  /**
   * サスペンションの縮み（ストローク）[m]。タイヤと直列のため、全体の縮みのうち、サスペンションが受け持つぶん。
   * タイヤの縮みは、全体の縮み（位置から求める）から、これを引いた値になる（issue #636・#651）。
   * 最初のtickで、静止時の釣り合いの値にする。
   */
  private travelM = 0;
  private isTravelInitialized = false;

  constructor(
    chassis: Matter.Body,
    wheel: Matter.Body,
    armPx: number,
    params: SuspensionParams,
    tire: TireParams,
    axleSprungMassKg: number,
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
    const axleLoadN = axleSprungMassKg * GRAVITY_MS2;
    this.damperMaxForceN = DAMPER_MAX_FORCE_G * axleLoadN;
    // 戻る向きは、ばねが最も縮んだときの力と荷重を、抑えられる大きさにする（戻りをじんわりにする）。
    this.damperReboundMaxForceN = DAMPER_REBOUND_MARGIN * (axleLoadN + this.springN * params.strokeLength);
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
    return this.travelM;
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
   * 2つは同じ力を伝え、縮みが足し合わさる。サスペンションの縮みをxs、全体の縮みをxとすると、つり合いは、
   *   バネ×xs + 減衰×xsの速さ = タイヤのバネ×(x−xs) + タイヤの減衰×(xの速さ−xsの速さ)
   * これをxsの速さについて解き、陰解法（後退オイラー）でxsを進める。減衰が大きくても発散しない。
   * タイヤの縮み（x−xs）は、実際の位置から求める。速度の積分で持つと、衝突解決による位置のずれで
   * 本当の縮みから離れ、暴走する。減衰が大きいと、サスペンションは動かない固い部品に近づく。
   * 減衰係数を単純に直列合成すると、小さいほう（タイヤ）に引きずられ、大きな減衰が効かなくなる。
   */
  private solveTransmittedForceN(totalCompressionM: number, compressionSpeed: number): number {
    if (!this.isTravelInitialized) {
      // 静止時の釣り合い: サスペンションの縮み = タイヤのバネ ÷ (バネ + タイヤのバネ) × 全体の縮み
      this.travelM = (this.tireSpringN / (this.springN + this.tireSpringN)) * totalCompressionM;
      this.isTravelInitialized = true;
    }
    const dampers = this.damperNs + this.tireDamperNs;
    const drive = (this.tireSpringN * totalCompressionM + this.tireDamperNs * compressionSpeed) / dampers;
    const stiffness = this.springN + this.tireSpringN;
    let unclamped = (this.travelM + STEP_SECONDS * drive) / (1 + (STEP_SECONDS * stiffness) / dampers);
    // ダンパーの力に上限を設ける（逃がし弁）。上限を超えるときは、ダンパーを、上限の一定の力に置き換えて解き直す。
    // 遅い動きには強く効き（戻りがゆっくり）、バンプのような速い動きでは、車体へ伝わる力が頭打ちになる。
    const damperForceN = (this.damperNs * (unclamped - this.travelM)) / STEP_SECONDS;
    const maxForceN = damperForceN > 0 ? this.damperMaxForceN : this.damperReboundMaxForceN;
    if (Math.abs(damperForceN) > maxForceN) {
      const capped = Math.sign(damperForceN) * maxForceN;
      const tireDriveN = this.tireSpringN * totalCompressionM + this.tireDamperNs * compressionSpeed - capped;
      unclamped =
        (this.travelM + (STEP_SECONDS * tireDriveN) / this.tireDamperNs) /
        (1 + (STEP_SECONDS * stiffness) / this.tireDamperNs);
    }
    // バンプストップ: ストロークは±strokeを超えない。そのとき、力はタイヤだけが伝える。
    const next = Math.max(-this.strokeM, Math.min(this.strokeM, unclamped));
    const travelSpeed = (next - this.travelM) / STEP_SECONDS;
    this.travelM = next;
    // 縮みが大きすぎても、力は上限で頭打ちにする。位置が大きくずれたときに、力が暴走しないため。
    const tireDeflectionM = Math.max(-MAX_TIRE_FORCE_DEFLECTION_M, Math.min(MAX_TIRE_FORCE_DEFLECTION_M, totalCompressionM - next));
    return this.tireSpringN * tireDeflectionM + this.tireDamperNs * (compressionSpeed - travelSpeed);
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

  /** afterUpdateで呼ぶ。横方向の拘束を適用する */
  constrain(): void {
    const { axis, perp } = this.basis();
    const anchor = this.anchor();
    const anchorVelocity = this.anchorVelocity();
    const relX = this.wheel.position.x - anchor.x;
    const relY = this.wheel.position.y - anchor.y;
    const lateral = relX * perp.x + relY * perp.y;

    // 軸方向は、位置も速度も変えない。ストロークの限界（バンプストップ）は、applyForcesが、サスペンションの
    // 縮みに掛ける。位置を押し戻すと、タイヤが地面へ押し込まれ、衝突の解決と打ち消し合って暴走する（issue #655）。
    const wheelVelocity = Matter.Body.getVelocity(this.wheel);
    const wheelVelocityRelative = { x: wheelVelocity.x - anchorVelocity.x, y: wheelVelocity.y - anchorVelocity.y };
    const axialVelocity = wheelVelocityRelative.x * axis.x + wheelVelocityRelative.y * axis.y;
    // 横方向: アンカーの横速度へ合わせ、位置のずれを0にする
    const lateralVelocity = 0;

    // 速度（位置の差分）を保ったまま位置だけをずらす（setPositionの既定動作）。
    Matter.Body.setPosition(this.wheel, {
      x: this.wheel.position.x - perp.x * lateral,
      y: this.wheel.position.y - perp.y * lateral,
    });
    Matter.Body.setVelocity(this.wheel, {
      x: anchorVelocity.x + axis.x * axialVelocity + perp.x * lateralVelocity,
      y: anchorVelocity.y + axis.y * axialVelocity + perp.y * lateralVelocity,
    });
  }
}
