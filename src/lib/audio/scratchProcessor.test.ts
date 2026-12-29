import assert from "node:assert/strict";
import { test } from "node:test";
import { interpolate, ScratchVoice, wrapPosition } from "../../../public/worklets/scratch-processor.js";
import { AudioTransport } from "./AudioTransport.ts";

const RATE = 48000;
const BLOCK = 128;

const near = (actual: number, expected: number, tolerance = 1e-9) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not ${expected}`);

/** A two-second loop of a 100 Hz sine, which joins up perfectly at its ends. */
function createVoice(bufferRate = RATE, loopSeconds = 2) {
  const data = Float32Array.from({ length: loopSeconds * bufferRate }, (_, i) =>
    Math.sin((2 * Math.PI * 100 * i) / bufferRate),
  );
  const voice = new ScratchVoice(RATE);
  voice.load([data, data], bufferRate, loopSeconds);
  return voice;
}

function render(voice: ScratchVoice, seconds: number, eachBlock?: (time: number) => void) {
  const blocks = Math.round((seconds * RATE) / BLOCK);
  const sound = new Float32Array(blocks * BLOCK);
  for (let i = 0; i < blocks; i++) {
    eachBlock?.((i * BLOCK) / RATE);
    const output = [new Float32Array(BLOCK), new Float32Array(BLOCK)];
    voice.render(output);
    sound.set(output[0]!, i * BLOCK);
  }
  return sound;
}

const positionSeconds = (voice: ScratchVoice) => voice.position / voice.bufferRate;
const largestStep = (sound: Float32Array) =>
  sound.reduce((most, value, i) => (i ? Math.max(most, Math.abs(value - sound[i - 1]!)) : 0), 0);

test("positions wrap in both directions", () => {
  assert.equal(wrapPosition(5, 100), 5);
  assert.equal(wrapPosition(100, 100), 0);
  assert.equal(wrapPosition(-1, 100), 99);
  assert.equal(wrapPosition(-250, 100), 50);
});

test("interpolation passes through samples and draws straight lines straight", () => {
  const ramp = Float32Array.from({ length: 16 }, (_, i) => i);
  assert.equal(interpolate(ramp, 5, 16), 5);
  near(interpolate(ramp, 5.25, 16), 5.25);
  near(interpolate(ramp, 7.9, 16), 7.9);
});

test("interpolation is accurate between samples and across the loop point", () => {
  const cycle = Float32Array.from({ length: 48 }, (_, i) => Math.sin((2 * Math.PI * i) / 48));
  for (const position of [0.5, 10.3, 46.5, 47.2, 47.9]) {
    near(interpolate(cycle, position, 48), Math.sin((2 * Math.PI * position) / 48), 0.001);
  }
});

test("a moving record stops when it is held, and falls silent", () => {
  const voice = createVoice();
  voice.grab(0.5, 1);
  const sound = render(voice, 0.5);
  near(voice.speed, 0, 1e-6);
  near(positionSeconds(voice), 0.5, 0.001);
  assert.ok(sound.slice(-BLOCK).every((value) => Math.abs(value) < 1e-4));
});

test("sound follows the hand forward and backward, to the exact place", () => {
  for (const speed of [1, 2.5, -1, -3]) {
    const voice = createVoice();
    voice.grab(1, 0);
    render(voice, 0.3, (time) => voice.move(time * speed));
    near(voice.speed, speed, 0.05);
    voice.move(0.3 * speed);
    render(voice, 0.5);
    near(positionSeconds(voice), 1 + 0.3 * speed, 1e-4);
  }
});

test("backward playback is the sound in reverse", () => {
  const voice = createVoice();
  voice.grab(1, -1);
  render(voice, 0.3, (time) => voice.move(-time));
  const start = voice.position;
  const output = [new Float32Array(BLOCK), new Float32Array(BLOCK)];
  voice.render(output);
  assert.ok(voice.position < start);
  near(output[0]![BLOCK - 1]!, Math.sin((2 * Math.PI * 100 * voice.position) / RATE), 0.001);
});

test("a hand can cross the loop point in both directions", () => {
  const voice = createVoice();
  voice.grab(0.1, 0);
  voice.move(-0.3);
  render(voice, 0.5);
  near(positionSeconds(voice), 1.8, 1e-4);
  voice.move(0.3);
  render(voice, 0.6);
  near(positionSeconds(voice), 0.4, 1e-4);
});

test("a steady hand gives a steady pitch, though it is reported in steps", () => {
  const voice = createVoice();
  voice.grab(0.2, 0);
  const speeds: number[] = [];
  render(voice, 0.6, (time) => {
    voice.move((Math.floor(time * 60) / 60) * 1.6);
    if (time > 0.25) speeds.push(voice.speed);
  });
  // Reports reach the audio thread only between blocks, so a little unevenness remains.
  for (const speed of speeds) near(speed, 1.6, 1.6 * 0.05);
});

test("speed is limited however fast the hand moves", () => {
  const voice = createVoice();
  voice.grab(0, 0);
  voice.move(500);
  let fastest = 0;
  render(voice, 0.2, () => (fastest = Math.max(fastest, Math.abs(voice.speed))));
  assert.equal(fastest, 6);
});

test("a buffer at another sample rate plays at the right speed", () => {
  const voice = createVoice(44100);
  voice.grab(0.2, 1);
  render(voice, 0.5, (time) => voice.move(time));
  voice.move(0.5);
  render(voice, 0.4);
  near(positionSeconds(voice), 0.7, 1e-4);
});

test("grabbing, alternating quickly, regrabbing and releasing never click", () => {
  const voice = createVoice();
  voice.grab(0.3, 1);
  // Pointer events arrive about 60 times a second, not once per block.
  let hand = 0;
  const wiggle = (time: number) => {
    const frame = Math.floor(time * 60) / 60;
    hand = 0.12 * Math.sin(2 * Math.PI * 4 * frame);
    voice.move(hand);
  };
  const steps = [largestStep(render(voice, 0.8, wiggle))];
  voice.release(1);
  steps.push(largestStep(render(voice, 0.05)));
  voice.grab(1.4, 1);
  steps.push(largestStep(render(voice, 0.2)));
  // The loop itself moves 0.013 per sample, so 0.08 is that at full speed.
  for (const step of steps) assert.ok(step < 0.08, String(steps));
});

test("a released record returns to normal speed, then the voice stops", () => {
  const voice = createVoice();
  voice.grab(0, 0);
  render(voice, 0.1, (time) => voice.move(-2 * time));
  voice.release(1);
  render(voice, 0.25);
  near(voice.speed, 1, 0.01);
  assert.ok(voice.active);
  render(voice, 0.1);
  assert.ok(!voice.active);
  assert.ok(render(voice, 0.05).every((value) => value === 0));
});

test("scratching leaves the shared position alone, so release is back in time", () => {
  const transport = new AudioTransport(20);
  transport.start(100);
  const voice = createVoice();
  voice.grab(transport.positionAt(103), 1);
  render(voice, 0.4, (time) => voice.move(-3 * time));
  voice.release(1);
  near(transport.positionAt(103.4), 3.4);
  near(transport.positionAt(103.4 + 200), 3.4);
});
