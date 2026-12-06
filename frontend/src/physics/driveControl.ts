import { normalizeAngleRad } from "./units";
import type { DriveType } from "../types/vehicle";

/** 車体がこの角度（ラジアン）を超えて傾いたら「転倒」とみなす。 */
export const OVERTURN_ANGLE_THRESHOLD_RAD = Math.PI / 2;

export interface DriveConditions {
  isFrontWheelGrounded: boolean;
  isRearWheelGrounded: boolean;
  chassisAngle: number;
  /** 省略時は四駆（前後どちらかが接地していれば駆動する） */
  driveType?: DriveType;
}

/** 駆動輪のいずれかが接地しているか。四駆は前後どちらか、FFは前輪、FRは後輪が駆動輪 */
export function isDrivenWheelGrounded(conditions: DriveConditions): boolean {
  switch (conditions.driveType ?? "awd") {
    case "ff":
      return conditions.isFrontWheelGrounded;
    case "fr":
      return conditions.isRearWheelGrounded;
    case "awd":
      return conditions.isFrontWheelGrounded || conditions.isRearWheelGrounded;
  }
}

/**
 * 駆動力（試験速度に応じた強制速度）を適用してよいかどうかを判定する純粋関数。
 * - 駆動輪が地面に接地していない（ジャンプ中・落下中・駆動輪だけ浮いた）場合は駆動しない
 * - 車体が転倒している場合は駆動しない（ブレーキがかかった状態を表す）
 * 角度は回転数ぶん増え続けるため、正規化した向きで判定する。空中で1回転して正しい向きで
 * 着地した車体の駆動を止めないため（issue #519・#535）。
 */
export function shouldApplyDrivingForce(conditions: DriveConditions): boolean {
  const isOverturned = Math.abs(normalizeAngleRad(conditions.chassisAngle)) > OVERTURN_ANGLE_THRESHOLD_RAD;
  return isDrivenWheelGrounded(conditions) && !isOverturned;
}

/** タイヤが路面へ伝えられる、加速度の上限(m/s²)。馬力が大きくても、これ以上は加速しない（空転の近似） */
export const MAX_TRACTION_ACCELERATION_MS2 = 6;
/** 低速では P/(m·v) が発散するため、この速度(m/s)以下は、この速度として計算する */
const MIN_SPEED_FOR_POWER_MS = 2;

/**
 * 駆動による加速度(m/s²)。馬力 P・車重 m・現在の速度 v から、a = P/(m·v) とし、タイヤの限界で頭打ちにする
 * （issue #635）。馬力が大きく車が軽いほど速く加速し、速度が上がるほど加速は弱まる。
 * 最高速度（試験速度）に達すると、加速しない（computeDrivenVelocityXが頭打ちにする）。
 */
export function computeDriveAccelerationMs2(powerKw: number, weightKg: number, speedMs: number): number {
  const powerW = powerKw * 1000;
  const available = powerW / (Math.max(1, weightKg) * Math.max(MIN_SPEED_FOR_POWER_MS, speedMs));
  return Math.min(MAX_TRACTION_ACCELERATION_MS2, available);
}

/**
 * 駆動を適用する1tickぶんの、水平速度(px/step)を計算する純粋関数。
 * - 最高速度に達するまで、一定の加速度で加速する。目標速度を超えて加速しない
 * - すでに目標速度以上（下り坂・段差の勢いなど）なら、駆動力は足さない（ブレーキもかけない）
 * 速度を直接目標へ置き換えず加算にしているため、段差・斜面で落ちた速度は、駆動で回復するまで
 * 落ちたままになる（段差・斜面で減速する）。
 */
export function computeDrivenVelocityX(
  currentVelocityXPerStep: number,
  targetVelocityXPerStep: number,
  accelerationPerStep2: number
): number {
  if (currentVelocityXPerStep >= targetVelocityXPerStep) return currentVelocityXPerStep;
  return Math.min(targetVelocityXPerStep, currentVelocityXPerStep + accelerationPerStep2);
}
