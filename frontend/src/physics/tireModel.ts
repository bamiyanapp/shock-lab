import type { SuspensionParams, TireParams } from "../types/vehicle";

/**
 * タイヤの衝撃吸収（issue #636）。タイヤを、サスペンションと直列につながるバネ・ダンパーとして扱う。
 * 路面からの衝撃は、タイヤ → サスペンションの順に伝わるため、タイヤが柔らかいほど、ピークの力が小さくなる。
 * 扁平率が高い（タイヤの側面が厚い）ほど、タイヤは柔らかく、衝撃を吸収する。
 */

/** 基準の扁平率(%)。タイヤ剛性（TireParams.stiffness）は、この扁平率のときの値として扱う */
export const REFERENCE_ASPECT_RATIO = 55;
/** タイヤの減衰係数 = タイヤのバネ定数 × この時間(s)。扁平率が高いほど、大きくなる */
const TIRE_DAMPING_TIME_S = 0.004;

/** タイヤの上下のバネ定数(N/m、1輪あたり)。扁平率が高いほど柔らかい */
export function tireSpringConstant(tire: TireParams): number {
  return tire.stiffness * (REFERENCE_ASPECT_RATIO / tire.aspectRatio);
}

/** タイヤの上下の減衰係数(N・s/m、1輪あたり) */
export function tireDamperCoefficient(tire: TireParams): number {
  return tireSpringConstant(tire) * TIRE_DAMPING_TIME_S * (tire.aspectRatio / REFERENCE_ASPECT_RATIO);
}

export interface EffectiveSuspension {
  /** サスペンションとタイヤを直列にした、バネ定数(N/m、1輪あたり) */
  springConstant: number;
  /** 直列にした、ゆっくりした揺れでの減衰係数(N・s/m、1輪あたり)。表示（減衰比）用。実際の力は、suspension.tsが解く */
  damperCoefficient: number;
  /** 全体の縮みのうち、サスペンション（ストロークになる側）が受け持つ割合（0〜1） */
  suspensionShare: number;
}

/** 直列の合成。a·b/(a+b) */
function series(a: number, b: number): number {
  return (a * b) / (a + b);
}

/**
 * バネ・ダンパーの並列を、直列につないだときの、ゆっくりした揺れでの減衰係数。
 * 縮みを、バネの割合で2つへ分けるため、それぞれの減衰に、縮みの割合の2乗を掛けて足す。
 * 単純な直列合成（a·b/(a+b)）は、大きな減衰が小さいほうへ引きずられ、誤りになる（issue #651）。
 */
function seriesDamper(suspensionDamper: number, tireDamper: number, suspensionShare: number): number {
  return suspensionDamper * suspensionShare ** 2 + tireDamper * (1 - suspensionShare) ** 2;
}

export function computeEffectiveSuspension(suspension: SuspensionParams, tire: TireParams): EffectiveSuspension {
  const tireSpring = tireSpringConstant(tire);
  const suspensionShare = tireSpring / (suspension.springConstant + tireSpring);
  return {
    springConstant: series(suspension.springConstant, tireSpring),
    damperCoefficient: seriesDamper(suspension.damperCoefficient, tireDamperCoefficient(tire), suspensionShare),
    suspensionShare,
  };
}
