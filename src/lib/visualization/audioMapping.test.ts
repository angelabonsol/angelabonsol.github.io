import assert from "node:assert/strict";
import { test } from "node:test";
import type { MixerState } from "@/types/mixer";
import type { Flower, FlowerLayer, MixerSnapshot } from "@/types/visualization";
import {
  beatPulse,
  bloom,
  createFlower,
  deckBalance,
  normalize,
  settleFlower,
  shapeLayer,
  smooth,
  updateFlower,
} from "./audioMapping.ts";
import { MAX_RADIUS } from "./constants.ts";
import { petalLean } from "./roseCurve.ts";

const near = (actual: number, expected: number, tolerance = 1e-9) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not ${expected}`);

const silence: MixerSnapshot = { levels: null, beat: null, soundOn: true, balance: 0.5 };
const loud: MixerSnapshot = {
  levels: { amplitude: 1, bass: 1, mid: 1, treble: 1 },
  beat: 0,
  soundOn: true,
  balance: 0.5,
};

function run(flower: Flower, mixer: MixerSnapshot, seconds: number, fps = 60): Flower {
  for (let i = 0; i < Math.round(seconds * fps); i++) updateFlower(flower, mixer, 1 / fps);
  return flower;
}

function getLayer(flower: Flower, index = 19): FlowerLayer {
  const layer = { depth: 0, scale: 0, rotation: 0, bow: 0, twist: 0, harmonic: 0, opacity: 0 };
  shapeLayer(flower, index, 20, layer);
  return layer;
}

test("readings are stretched to 0..1 and clamped", () => {
  assert.equal(normalize(0.5, [0, 1]), 0.5);
  assert.equal(normalize(-3, [0.1, 0.7]), 0);
  assert.equal(normalize(3, [0.1, 0.7]), 1);
});

test("smoothing does not depend on the frame rate", () => {
  let slow = 0;
  let fast = 0;
  for (let i = 0; i < 30; i++) slow = smooth(slow, 1, 1 / 30, 0.3);
  for (let i = 0; i < 120; i++) fast = smooth(fast, 1, 1 / 120, 0.3);
  near(slow, fast);
  near(slow, 1 - Math.exp(-1 / 0.3));
});

test("the beat pulse peaks on each beat and has faded before the next", () => {
  assert.equal(beatPulse(0), 1);
  assert.equal(beatPulse(17), 1);
  assert.ok(beatPulse(17.95) < 0.01);
});

test("nothing pulses in silence, even while the clock runs", () => {
  const flower = run(createFlower(0.5), { ...silence, beat: 4 }, 2);
  assert.equal(flower.beat, 0);
  assert.equal(bloom(flower), 0);
  assert.equal(flower.rippleStrength, 0);
});

test("each band moves its own part of the flower", () => {
  const still = getLayer(createFlower(0.5));
  const hear = (levels: Partial<Flower>) => getLayer({ ...createFlower(0.5), ...levels });
  assert.ok(hear({ bass: 1 }).scale > still.scale);
  assert.equal(hear({ bass: 1 }).bow, still.bow);
  assert.notEqual(hear({ mid: 1 }).bow, still.bow);
  assert.equal(hear({ mid: 1 }).scale, still.scale);
  assert.ok(hear({ treble: 1 }).opacity > still.opacity);
  assert.equal(hear({ treble: 1 }).scale, still.scale);
});

test("paired curves meet at the tips, so eight petals never look like sixteen", () => {
  for (const mid of [0, 0.5, 1]) {
    const flower = { ...createFlower(0.5), mid };
    const tip = (index: number) => {
      const { rotation, bow, twist } = getLayer(flower, index);
      return rotation + petalLean(1, bow, twist);
    };
    // Petals are 45 degrees apart. These tips are within 2 degrees.
    assert.ok(Math.abs(tip(18) - tip(19)) < (2 * Math.PI) / 180);
  }
});

test("petals stay inside the display at the loudest possible moment", () => {
  const flower = createFlower(0.5);
  Object.assign(flower, { bass: 1, mid: 1, treble: 1, beat: 1, transient: 1, rippleStrength: 1 });
  for (let time = 0; time < 8; time += 0.1) {
    for (let position = 0; position < 1.5; position += 0.1) {
      Object.assign(flower, { time, ripplePosition: position });
      for (let i = 0; i < 20; i++) assert.ok(getLayer(flower, i).scale <= MAX_RADIUS);
    }
  }
});

test("a sudden sound starts one ripple, even with both decks paused", () => {
  const flower = createFlower(0.5);
  run(flower, { ...loud, beat: null }, 0.1);
  assert.ok(flower.rippleStrength > 0.28);
  assert.ok(flower.ripplePosition < 0.3);
});

test("after pausing, the flower returns to rest and stops turning", () => {
  const flower = run(createFlower(0.5), loud, 3);
  assert.ok(flower.spin > 0.1);
  run(flower, silence, 6);
  assert.ok(bloom(flower) < 0.001 && flower.mid < 0.001 && flower.spin < 0.001);
  near(flower.brightness, 0.8, 0.001);
});

test("muting dims the flower, but Sound off before any music does not", () => {
  const muted = run(createFlower(0.5), { ...silence, beat: 1, soundOn: false }, 3);
  assert.ok(muted.brightness < 0.45);
  const idle = run(createFlower(0.5), { ...silence, soundOn: false }, 3);
  near(idle.brightness, 0.8);
});

test("with reduced motion only color and brightness change", () => {
  const flower = createFlower(0.5);
  const before = getLayer(flower);
  settleFlower(flower, { ...loud, balance: 1 });
  assert.deepEqual(getLayer(flower), before);
  assert.equal(flower.balance, 1);
});

test("color follows the deck that can be heard", () => {
  const mixer = (a: boolean, b: boolean, crossfade: number, volume = 0.8): MixerState => ({
    decks: {
      a: { status: a ? "playing" : "stopped", volume },
      b: { status: b ? "playing" : "stopped", volume: 0.8 },
    },
    crossfade,
    soundOn: true,
    problem: null,
  });
  near(deckBalance(mixer(false, false, 0.3)), 0.3);
  near(deckBalance(mixer(true, false, 0.5)), 0);
  near(deckBalance(mixer(false, true, 0.5)), 1);
  near(deckBalance(mixer(true, true, 0.5)), 0.5);
  near(deckBalance(mixer(true, true, 0)), 0);
  assert.ok(deckBalance(mixer(true, true, 0.5, 0.2)) > 0.9);
});
