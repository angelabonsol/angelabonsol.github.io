import assert from "node:assert/strict";
import { test } from "node:test";
import { knobAngle } from "./math.ts";

test("the knob turns 270 degrees and stops at each end", () => {
  assert.deepEqual([0, 0.5, 1, 7].map(knobAngle), [-135, 0, 135, 135]);
});
