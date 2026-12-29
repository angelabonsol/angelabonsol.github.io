"use client";

import { type PointerEvent, useRef } from "react";

const MAX_GAP_MS = 400;
const MAX_DISTANCE_PX = 10;

/**
 * Detects two quick taps in one place, with a mouse or a finger. The browser's own events are
 * no help here: touch screens send no click for a slider, and dblclick counts quick drags.
 */
export function useDoubleTap(onDoubleTap: () => void) {
  const down = useRef({ x: 0, y: 0 });
  const lastTap = useRef(-Infinity);

  return {
    onPointerDownCapture: (event: PointerEvent) => {
      down.current = { x: event.clientX, y: event.clientY };
    },
    onPointerUpCapture: (event: PointerEvent) => {
      const { x, y } = down.current;
      const moved = Math.hypot(event.clientX - x, event.clientY - y) > MAX_DISTANCE_PX;
      const isSecond = event.timeStamp - lastTap.current < MAX_GAP_MS;
      lastTap.current = moved || isSecond ? -Infinity : event.timeStamp;
      if (isSecond && !moved) onDoubleTap();
    },
  };
}
