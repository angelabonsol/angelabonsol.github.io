import assert from "node:assert/strict";
import { test } from "node:test";
import {
  bandEnergy,
  equalPowerGains,
  loopPosition,
  midiToFrequency,
  rootMeanSquare,
  volumeToGain,
} from "./math.ts";

const near = (actual: number, expected: number, tolerance = 1e-9) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not ${expected}`);

test("the crossfader reaches both decks and shares the center", () => {
  near(equalPowerGains(0).a, 1);
  near(equalPowerGains(0).b, 0);
  near(equalPowerGains(0.5).a, Math.SQRT1_2);
  near(equalPowerGains(0.5).b, Math.SQRT1_2);
  near(equalPowerGains(1).a, 0);
  near(equalPowerGains(1).b, 1);
});

test("the crossfader keeps total power constant and ignores out-of-range values", () => {
  for (let x = 0; x <= 1; x += 0.01) {
    const { a, b } = equalPowerGains(x);
    near(a * a + b * b, 1);
  }
  assert.deepEqual(equalPowerGains(-2), equalPowerGains(0));
  assert.deepEqual(equalPowerGains(9), equalPowerGains(1));
});

test("knob volume runs from silent to full, with half way at about -12 dB", () => {
  assert.equal(volumeToGain(0), 0);
  assert.equal(volumeToGain(1), 1);
  assert.equal(volumeToGain(1.5), 1);
  near(20 * Math.log10(volumeToGain(0.5)), -12.04, 0.01);
});

test("positions wrap at the loop boundary", () => {
  assert.equal(loopPosition(0, 20), 0);
  assert.equal(loopPosition(20, 20), 0);
  assert.equal(loopPosition(47.5, 20), 7.5);
  assert.equal(loopPosition(-1, 20), 19);
});

test("notes convert to frequencies", () => {
  assert.equal(midiToFrequency(69), 440);
  assert.equal(midiToFrequency(57), 220);
  near(midiToFrequency(60), 261.6256, 0.0001);
});

test("signal levels", () => {
  const data = new Uint8Array(1000);
  data.fill(255, 0, 100);
  assert.equal(bandEnergy(data, 40000, 0, 2000), 1);
  assert.equal(bandEnergy(data, 40000, 2000, 20000), 0);
  near(bandEnergy(data, 40000, 0, 4000), 0.5);
  assert.equal(rootMeanSquare(new Float32Array(8)), 0);
  assert.equal(rootMeanSquare(new Float32Array([0.5, -0.5])), 0.5);
});
