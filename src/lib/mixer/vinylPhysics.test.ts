import assert from "node:assert/strict";
import { test } from "node:test";
import {
  angleDifference,
  angularVelocity,
  approach,
  NORMAL_SPEED,
  playbackOffset,
  pointerAngle,
} from "./vinylPhysics.ts";

const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);

test("normal speed is 33⅓ rpm", () => {
  near(NORMAL_SPEED, ((100 / 3) * 2 * Math.PI) / 60);
});

test("pointer angles grow clockwise on screen", () => {
  near(pointerAngle(110, 50, 100, 50), 0);
  near(pointerAngle(100, 60, 100, 50), Math.PI / 2);
  near(pointerAngle(90, 50, 100, 50), Math.PI);
  near(pointerAngle(100, 40, 100, 50), -Math.PI / 2);
});

test("crossing from π to −π is a small turn, both ways", () => {
  near(angleDifference(Math.PI - 0.1, -Math.PI + 0.1), 0.2);
  near(angleDifference(-Math.PI + 0.1, Math.PI - 0.1), -0.2);
  near(angleDifference(0.3, 0.5), 0.2);
  near(angleDifference(0, 9 * Math.PI), Math.PI);
});

test("small steps around a circle add up to whole turns", () => {
  for (const direction of [1, -1]) {
    let total = 0;
    let last = pointerAngle(1, 0, 0, 0);
    for (let i = 1; i <= 200; i++) {
      const theta = (direction * i * 2 * Math.PI * 3) / 200;
      const angle = pointerAngle(Math.cos(theta), Math.sin(theta), 0, 0);
      total += angleDifference(last, angle);
      last = angle;
    }
    near(total, direction * 6 * Math.PI);
  }
});

test("angular velocity is turn over time, and safe when no time passes", () => {
  near(angularVelocity(Math.PI, 0.5), 2 * Math.PI);
  near(angularVelocity(-1, 0.1), -10);
  assert.equal(angularVelocity(1, 0), 0);
});

test("one turn is 1.8 seconds of sound, and backward is negative", () => {
  near(playbackOffset(2 * Math.PI), 1.8);
  near(playbackOffset(-Math.PI), -0.9);
});

test("approach stops at its target from either side", () => {
  assert.equal(approach(-1, 1, 0.5), -0.5);
  assert.equal(approach(0.9, 1, 0.5), 1);
  assert.equal(approach(3, 1, 5), 1);
});
