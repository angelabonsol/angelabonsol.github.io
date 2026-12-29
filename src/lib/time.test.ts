import assert from "node:assert/strict";
import { test } from "node:test";
import { createClock, untilNextMinute } from "./time.ts";

const newYork = createClock("America/New_York");

test("New York time follows daylight saving", () => {
  assert.equal(newYork(Date.UTC(2026, 11, 29, 20, 42)), "3:42 PM EST");
  assert.equal(newYork(Date.UTC(2026, 6, 4, 19, 42)), "3:42 PM EDT");
  // In 2027, clocks go forward on March 14 at 2:00, and back on November 7 at 2:00.
  assert.equal(newYork(Date.UTC(2027, 2, 14, 6, 59)), "1:59 AM EST");
  assert.equal(newYork(Date.UTC(2027, 2, 14, 7, 0)), "3:00 AM EDT");
  assert.equal(newYork(Date.UTC(2027, 10, 7, 5, 59)), "1:59 AM EDT");
  assert.equal(newYork(Date.UTC(2027, 10, 7, 6, 0)), "1:00 AM EST");
});

test("the clock waits for the start of the next minute", () => {
  assert.equal(untilNextMinute(120_000), 60_000);
  assert.equal(untilNextMinute(179_999), 1);
});
