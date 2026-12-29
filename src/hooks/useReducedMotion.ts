"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** The visitor's choice on this page. The device's own setting always wins over it. */
let paused = false;
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  listeners.add(onChange);
  return () => {
    query.removeEventListener("change", onChange);
    listeners.delete(onChange);
  };
}

const deviceReducesMotion = () => window.matchMedia(QUERY).matches;

/** Whether motion that is driven by JavaScript must stop. CSS follows the device by itself. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => paused || deviceReducesMotion(),
    () => false,
  );
}

/** Whether the device already asks for less motion, which leaves nothing to switch off. */
export function useDeviceReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, deviceReducesMotion, () => false);
}

export function toggleMotion(): void {
  paused = !paused;
  for (const listener of listeners) listener();
}
