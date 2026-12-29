import assert from "node:assert/strict";
import { test } from "node:test";
import { petalCount, polarToCartesian, rosePoints, roseRadius, shapePetal } from "./roseCurve.ts";

const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);

/** Counts petals from the drawing itself: distinct directions in which a tip points. */
function countTips(k: number): number {
  const directions = rosePoints(k, 5040)
    .filter(({ x, y }) => Math.hypot(x, y) > 1 - 1e-9)
    .map(({ x, y }) => (Math.round((Math.atan2(y, x) * 1800) / Math.PI) + 3600) % 3600);
  return new Set(directions).size;
}

test("polar coordinates become x and y around a center", () => {
  near(polarToCartesian(2, 0).x, 2);
  near(polarToCartesian(2, Math.PI / 2).y, 2);
  near(polarToCartesian(1, Math.PI, 10, 5).x, 9);
  near(polarToCartesian(-1, 0).x, -1);
});

test("the default flower has eight petals, 45 degrees apart", () => {
  const tips = rosePoints(4)
    .filter(({ x, y }) => Math.hypot(x, y) > 0.99999)
    .map(({ x, y }) => (Math.round((Math.atan2(y, x) * 180) / Math.PI) + 360) % 360)
    .sort((a, b) => a - b);
  assert.deepEqual(tips, [0, 45, 90, 135, 180, 225, 270, 315]);
});

test("the petal rule matches the petals drawn for every k in the demo", () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8].map(petalCount), [1, 4, 3, 8, 5, 12, 7, 16]);
  for (let k = 1; k <= 8; k++) assert.equal(countTips(k), petalCount(k), `k = ${k}`);
});

test("a rose never reaches beyond a", () => {
  for (let theta = 0; theta < 7; theta += 0.01) assert.ok(Math.abs(roseRadius(theta, 4, 3)) <= 3);
});

test("bending petals keeps their number, direction and length", () => {
  for (const harmonic of [-0.1, 0, 0.02, 0.3]) {
    near(shapePetal(1, harmonic), 1);
    near(shapePetal(-1, harmonic), -1);
    near(shapePetal(0, harmonic), 0);
    for (let c = 0.01; c <= 1; c += 0.01) {
      const r = shapePetal(c, harmonic);
      assert.ok(r > 0 && r <= 1 + 1e-9, `c ${c}, harmonic ${harmonic}: ${r}`);
    }
  }
});
