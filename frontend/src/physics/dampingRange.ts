import { computeSuspensionTheory } from "./suspensionTheory";
import { computeEffectiveSuspension } from "./tireModel";
import type { VehicleConfig } from "../types/vehicle";

/**
 * ダンパー減衰係数の設定範囲を、減衰比ζが1〜3になる値に合わせる（issue #829）。
 * ζが1未満だと揺れが残り続け、3を超えると、サスペンションがほとんど動かない。どちらも現実的でない。
 * 範囲は、ばね定数・車重・タイヤ（扁平率）から決まるため、それらを変えると、範囲も変わる。
 */
export const DAMPING_RATIO_MIN = 1;
export const DAMPING_RATIO_MAX = 3;

export interface DamperBounds {
  min: number;
  max: number;
  /** スライダーの刻み(N・s/m)。範囲の端を、この刻みの倍数へ丸める（表示が、きりのよいkN・s/mになる） */
  step: number;
}

/** 車両設定の減衰比ζ（タイヤを直列にした、ばね・ダンパーで求める。サスペンション画面の表示と同じ） */
export function computeDampingRatio(vehicle: VehicleConfig): number {
  const effective = computeEffectiveSuspension(vehicle.suspension, vehicle.tire);
  return computeSuspensionTheory(effective.springConstant, effective.damperCoefficient, vehicle.body.weightKg).dampingRatio;
}

/**
 * ζが1〜3になる、ダンパー減衰係数(N・s/m)の範囲。
 * ζは、減衰係数の一次式（直列にした減衰が、サスペンションの減衰に比例するため）。減衰係数が0と1の
 * 2点のζから、傾きを求めて、ζが1・3になる減衰係数を逆算する。式を、suspensionTheoryと重複させない。
 * 端は、刻み（bounds.step）の倍数へ内側に丸め、全体の範囲（bounds）の内側へ収める。ζは、必ず1〜3に収まる。
 */
export function computeDamperRange(vehicle: VehicleConfig, bounds: DamperBounds): { min: number; max: number } {
  const ratioAt = (damperCoefficient: number) =>
    computeDampingRatio({ ...vehicle, suspension: { ...vehicle.suspension, damperCoefficient } });
  const atZero = ratioAt(0);
  const slope = ratioAt(1) - atZero;
  const damperFor = (ratio: number) => (ratio - atZero) / slope;

  const max = Math.min(bounds.max, Math.max(bounds.min, Math.floor(damperFor(DAMPING_RATIO_MAX) / bounds.step) * bounds.step));
  const min = Math.min(max, Math.max(bounds.min, Math.ceil(damperFor(DAMPING_RATIO_MIN) / bounds.step) * bounds.step));
  return { min, max };
}
