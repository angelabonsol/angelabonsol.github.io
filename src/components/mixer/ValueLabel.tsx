"use client";

import { useRecentChange } from "@/hooks/useRecentChange";

/** A control's name, replaced by its value while the value is changing. */
export function ValueLabel({ label, value }: { label: string; value: number }) {
  return useRecentChange(value) ? `${Math.round(value * 100)}%` : label;
}
