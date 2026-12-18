import Matter from "matter-js";
import { describe, expect, it, vi } from "vitest";
import { WheelContactTracker } from "./wheelContactTracker";

// 着地の瞬間（非接地→接地）の検知は、衝撃音・底付き判定の前提になる。
// 1本のタイヤがバンプの継ぎ目など複数の地面パーツに同時接触しても、
// 着地通知は1回だけにし、全ての接触が終わるまで接地とみなすことを固定する。
describe("WheelContactTracker", () => {
  const groundA = Matter.Bodies.rectangle(0, 100, 200, 20, { isStatic: true });
  const groundB = Matter.Bodies.rectangle(200, 100, 200, 20, { isStatic: true });
  const frontWheel = Matter.Bodies.circle(0, 0, 10);
  const rearWheel = Matter.Bodies.circle(100, 0, 10);
  const otherBody = Matter.Bodies.rectangle(0, -100, 50, 50);

  const pair = (bodyA: Matter.Body, bodyB: Matter.Body) => ({ bodyA, bodyB }) as Matter.Pair;
  const event = (...pairs: Matter.Pair[]) =>
    ({ pairs }) as Matter.IEventCollision<Matter.Engine>;

  it("非接地から接地した瞬間だけonLandingを呼ぶ（前後輪は独立）", () => {
    const onLanding = vi.fn();
    const tracker = new WheelContactTracker([groundA, groundB], frontWheel, rearWheel, onLanding);

    tracker.handleCollisionStart(event(pair(frontWheel, groundA)));
    expect(onLanding).toHaveBeenCalledTimes(1);
    expect(onLanding).toHaveBeenCalledWith(frontWheel);
    expect(tracker.frontWheelContactCount).toBe(1);
    expect(tracker.rearWheelContactCount).toBe(0);

    // 継ぎ目で2つ目の地面パーツにも触れても、着地通知は増えない
    tracker.handleCollisionStart(event(pair(groundB, frontWheel)));
    expect(onLanding).toHaveBeenCalledTimes(1);
    expect(tracker.frontWheelContactCount).toBe(2);

    tracker.handleCollisionStart(event(pair(rearWheel, groundA)));
    expect(onLanding).toHaveBeenCalledTimes(2);
    expect(onLanding).toHaveBeenLastCalledWith(rearWheel);
  });

  it("接触が1つ残っている間は接地のままで、全部離れてから再着地で再び通知する", () => {
    const onLanding = vi.fn();
    const tracker = new WheelContactTracker([groundA, groundB], frontWheel, rearWheel, onLanding);

    tracker.handleCollisionStart(event(pair(frontWheel, groundA), pair(frontWheel, groundB)));
    tracker.handleCollisionEnd(event(pair(frontWheel, groundA)));
    expect(tracker.frontWheelContactCount).toBe(1);

    // まだ接地しているので、新しい接触でも着地通知はしない
    tracker.handleCollisionStart(event(pair(frontWheel, groundA)));
    expect(onLanding).toHaveBeenCalledTimes(1);
    tracker.handleCollisionEnd(event(pair(frontWheel, groundA), pair(frontWheel, groundB)));
    expect(tracker.frontWheelContactCount).toBe(0);

    tracker.handleCollisionStart(event(pair(frontWheel, groundB)));
    expect(onLanding).toHaveBeenCalledTimes(2);
  });

  it("地面でない相手との衝突や、対応する開始のない終了では数えない（負にもならない）", () => {
    const onLanding = vi.fn();
    const tracker = new WheelContactTracker([groundA], frontWheel, rearWheel, onLanding);

    tracker.handleCollisionStart(event(pair(frontWheel, otherBody), pair(otherBody, rearWheel)));
    expect(onLanding).not.toHaveBeenCalled();
    expect(tracker.frontWheelContactCount).toBe(0);
    expect(tracker.rearWheelContactCount).toBe(0);

    tracker.handleCollisionEnd(event(pair(frontWheel, groundA)));
    expect(tracker.frontWheelContactCount).toBe(0);
  });
});
