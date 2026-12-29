"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** The page is built once and served for months, so the browser corrects the year. */
export function CurrentYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
}
