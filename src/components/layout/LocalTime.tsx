"use client";

import { useSyncExternalStore } from "react";
import { createClock, untilNextMinute } from "@/lib/time";

function subscribe(onChange: () => void) {
  let timer = 0;
  const schedule = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(tick, untilNextMinute(Date.now()));
  };
  function tick() {
    onChange();
    schedule();
  }
  // Browsers slow timers down in hidden tabs, so the time is corrected on return.
  const onVisible = () => {
    if (document.visibilityState === "visible") tick();
  };
  schedule();
  document.addEventListener("visibilitychange", onVisible);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", onVisible);
  };
}

const clocks = new Map<string, (time: number) => string>();

function readClock(timeZone: string): string {
  let clock = clocks.get(timeZone);
  if (!clock) clocks.set(timeZone, (clock = createClock(timeZone)));
  return clock(Date.now());
}

/**
 * The time in another place. The page is built long before it is read, so the HTML holds no time
 * and the browser fills it in. It renders again only when the minute changes.
 */
export function LocalTime({ timeZone }: { timeZone: string }) {
  return useSyncExternalStore(
    subscribe,
    () => readClock(timeZone),
    () => "",
  );
}
