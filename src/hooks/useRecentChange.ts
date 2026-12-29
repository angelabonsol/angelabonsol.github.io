"use client";

import { useEffect, useState } from "react";

/** True while a value is changing, and for a moment afterwards. */
export function useRecentChange(value: number, milliseconds = 1100): boolean {
  const [last, setLast] = useState(value);
  const [recent, setRecent] = useState(false);
  if (value !== last) {
    setLast(value);
    setRecent(true);
  }

  useEffect(() => {
    if (!recent) return;
    const timer = window.setTimeout(() => setRecent(false), milliseconds);
    return () => window.clearTimeout(timer);
  }, [recent, value, milliseconds]);

  return recent;
}
