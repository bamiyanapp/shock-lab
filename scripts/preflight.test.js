const assert = require("node:assert/strict");
const { test } = require("node:test");
const { STEPS, runSteps } = require("./preflight.js");

test("lint・test・build・bundle sizeの順に実行する", () => {
  assert.deepEqual(
    STEPS.map(([label]) => label),
    ["frontend lint", "frontend test", "frontend build", "bundle size"],
  );
});

test("途中で失敗したら後続を実行せず終了コードを返す", () => {
  const calls = [];
  const spawn = (command, args) => {
    calls.push(args.join(" "));
    return { status: calls.length === 2 ? 3 : 0 };
  };
  assert.equal(runSteps(STEPS, spawn), 3);
  assert.equal(calls.length, 2);
});

test("全て成功したら0を返す", () => {
  assert.equal(runSteps(STEPS, () => ({ status: 0 })), 0);
});
