import Matter from "matter-js";
import { describe, expect, it } from "vitest";
import { collisionPartsOf, resolveWheelPenetration } from "./wheelGroundResolver";

function overlapDepth(wheel: Matter.Body, ground: Matter.Body): number {
  const collision = Matter.Collision.collides(wheel, ground);
  return collision?.collided ? collision.depth : 0;
}

describe("resolveWheelPenetration（issue #633）", () => {
  const ground = () => Matter.Bodies.rectangle(0, 330, 2000, 60, { isStatic: true }); // 上面はy=300
  const wheel = (y: number) => Matter.Bodies.polygon(0, y, 60, 20);

  it("地面へめり込んだタイヤを、地面の上へ押し戻す", () => {
    const body = ground();
    const tire = wheel(300 - 20 + 15); // 15px、めり込む
    const chassis = Matter.Bodies.rectangle(0, 250, 100, 20);
    resolveWheelPenetration(tire, chassis, collisionPartsOf([body]));
    expect(overlapDepth(tire, body)).toBeLessThanOrEqual(0.5);
  });

  it("車体も、タイヤと同じだけ動かす（ストロークを変えない）", () => {
    const body = ground();
    const tire = wheel(300 - 20 + 15);
    const chassis = Matter.Bodies.rectangle(0, 250, 100, 20);
    const gapBefore = tire.position.y - chassis.position.y;
    resolveWheelPenetration(tire, chassis, collisionPartsOf([body]));
    expect(tire.position.y - chassis.position.y).toBeCloseTo(gapBefore, 6);
    expect(chassis.position.y).toBeLessThan(250);
  });

  it("めり込んでいない、または浅いときは、動かさない", () => {
    const body = ground();
    const tire = wheel(300 - 20 + 0.2);
    const chassis = Matter.Bodies.rectangle(0, 250, 100, 20);
    resolveWheelPenetration(tire, chassis, collisionPartsOf([body]));
    expect(tire.position.y).toBeCloseTo(280.2, 6);
    expect(chassis.position.y).toBe(250);
  });

  it("複合ボディは、子パーツで判定する", () => {
    const strips = [0, 1].map((i) => Matter.Bodies.rectangle(i * 40, 330, 40, 60));
    const compound = Matter.Body.create({ parts: strips, isStatic: true });
    expect(collisionPartsOf([compound])).toHaveLength(2);
  });
});
