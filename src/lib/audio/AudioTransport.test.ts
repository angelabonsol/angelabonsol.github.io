import assert from "node:assert/strict";
import { test } from "node:test";
import { AudioTransport } from "./AudioTransport.ts";

const LOOP = 20;
const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);

test("the first deck starts at zero and the second joins at the current position", () => {
  const transport = new AudioTransport(LOOP);
  near(transport.start(100), 0);
  near(transport.start(107.3), 7.3);
});

test("a deck joining after several loops still lands on the right beat", () => {
  const transport = new AudioTransport(LOOP);
  transport.start(3);
  near(transport.start(3 + LOOP * 500 + 12.5), 12.5);
});

test("pausing keeps the position for the next start", () => {
  const transport = new AudioTransport(LOOP);
  transport.start(10);
  transport.pause(16.25);
  near(transport.positionAt(9999), 6.25);
  near(transport.start(50), 6.25);
  near(transport.positionAt(51), 7.25);
});

test("repeated toggling does not accumulate error", () => {
  const transport = new AudioTransport(LOOP);
  let clock = 0;
  for (let i = 0; i < 2000; i++) {
    transport.start(clock);
    clock += 0.625;
    transport.pause(clock);
    clock += 0.37;
  }
  // 2000 beats is 62 loops and 16 beats.
  near(transport.start(clock), 10);
});

test("pausing before a scheduled start does not wrap backwards", () => {
  const transport = new AudioTransport(LOOP);
  transport.start(5.02);
  transport.pause(5);
  near(transport.start(8), 0);
});
