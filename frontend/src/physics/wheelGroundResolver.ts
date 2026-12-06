import Matter from "matter-js";

// 浅い接触は、Matter.jsの通常の衝突解決に任せる。これを超えたぶんを、強制的に押し戻す。
const PENETRATION_SLOP_PX = 0.5;
const MAX_PASSES = 3;

/** 複合ボディは子パーツ（parts[1..]）が実際の衝突形状。単一ボディはそのもの */
export function collisionPartsOf(bodies: Matter.Body[]): Matter.Body[] {
  return bodies.flatMap((body) => (body.parts.length > 1 ? body.parts.slice(1) : [body]));
}

/**
 * タイヤが地面へめり込んだぶんを、押し戻す（issue #633）。
 * 重い車がバンプストップ（ストロークの限界）まで沈むと、サスペンションの拘束がタイヤを地面へ
 * 押し込み、通常の衝突解決では戻しきれない。そこで、地面から出る向きにタイヤを動かし、車体も
 * 同じだけ動かす。相対位置（ストローク）は変わらないため、バンプストップに乗ったまま持ち上がる。
 */
export function resolveWheelPenetration(wheel: Matter.Body, chassis: Matter.Body, groundParts: Matter.Body[]): void {
  for (let pass = 0; pass < MAX_PASSES; pass += 1) {
    let moved = false;
    for (const part of groundParts) {
      if (!Matter.Bounds.overlaps(wheel.bounds, part.bounds)) continue;
      const collision = Matter.Collision.collides(wheel, part);
      if (!collision?.collided || collision.depth <= PENETRATION_SLOP_PX) continue;
      // normalの向きは実装依存のため、地面のパーツから離れる向きへそろえる。
      const away = { x: wheel.position.x - part.position.x, y: wheel.position.y - part.position.y };
      const sign = collision.normal.x * away.x + collision.normal.y * away.y >= 0 ? 1 : -1;
      const push = {
        x: collision.normal.x * collision.depth * sign,
        y: collision.normal.y * collision.depth * sign,
      };
      Matter.Body.translate(wheel, push);
      Matter.Body.translate(chassis, push);
      moved = true;
    }
    if (!moved) return;
  }
}
