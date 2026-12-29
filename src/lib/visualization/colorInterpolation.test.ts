import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DECK_A_PALETTE,
  DECK_B_PALETTE,
  hexToRgb,
  layerBalance,
  mixColors,
  mixPalettes,
} from "./colorInterpolation.ts";

test("hex colors are read correctly", () => {
  assert.deepEqual(hexToRgb("#ff69b4"), [255, 105, 180]);
});

test("each end of the crossfader is exactly its deck's palette", () => {
  assert.deepEqual(mixPalettes(DECK_A_PALETTE, DECK_B_PALETTE, 0), DECK_A_PALETTE);
  assert.deepEqual(mixPalettes(DECK_A_PALETTE, DECK_B_PALETTE, 1), DECK_B_PALETTE);
  assert.deepEqual(mixColors([0, 0, 0], [255, 255, 255], 7), [255, 255, 255]);
});

test("color never jumps as the crossfader moves", () => {
  let previous = mixColors(DECK_A_PALETTE.deep, DECK_B_PALETTE.deep, 0);
  for (let x = 0.01; x <= 1; x += 0.01) {
    const color = mixColors(DECK_A_PALETTE.deep, DECK_B_PALETTE.deep, x);
    color.forEach((channel, i) => assert.ok(Math.abs(channel - previous[i]!) <= 3));
    previous = color;
  }
});

test("layers share both colors in the middle and agree at the ends", () => {
  assert.equal(layerBalance(0, 0), 0);
  assert.equal(layerBalance(1, 1), 1);
  assert.ok(layerBalance(0.5, 0) > 0.5 && layerBalance(0.5, 1) < 0.5);
  for (let balance = 0; balance <= 1; balance += 0.05) {
    for (const depth of [0, 0.5, 1]) {
      const value = layerBalance(balance, depth);
      assert.ok(value >= 0 && value <= 1);
    }
  }
});
