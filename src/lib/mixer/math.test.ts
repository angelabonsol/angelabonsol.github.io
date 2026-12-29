import assert from "node:assert/strict";
import { test } from "node:test";
import { flowerLayers, knobAngle, roseCurve } from "./math.ts";

test("k = 4 draws eight petals, 45 degrees apart", () => {
  const tips = roseCurve(4)
    .filter(({ x, y }) => Math.hypot(x, y) > 0.99999)
    .map(({ x, y }) => (Math.round((Math.atan2(y, x) * 180) / Math.PI) + 360) % 360)
    .sort((a, b) => a - b);
  assert.deepEqual(tips, [0, 45, 90, 135, 180, 225, 270, 315]);
});

test("the knob turns 270 degrees and stops at each end", () => {
  assert.deepEqual([0, 0.5, 1, 7].map(knobAngle), [-135, 0, 135, 135]);
});

test("flower layers stay inside the display", () => {
  const layers = flowerLayers(18, 12345, 1);
  assert.equal(layers.length, 18);
  assert.ok(layers.every(({ scale, opacity }) => scale < 1 && opacity <= 1));
});
