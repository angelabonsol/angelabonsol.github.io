"use client";

import { type CSSProperties, type PointerEvent, useRef } from "react";
import { useDoubleTap } from "@/hooks/useDoubleTap";
import { DEFAULT_VOLUME, KNOB_TRAVEL_PX } from "@/lib/mixer/constants";
import { clamp, knobAngle } from "@/lib/mixer/math";
import styles from "./RotaryKnob.module.css";

interface RotaryKnobProps {
  label: string;
  /** 0 to 1. */
  value: number;
  onChange: (value: number) => void;
}

const TICKS = Array.from({ length: 11 }, (_, i) => knobAngle(i / 10));

/**
 * The drawn knob handles dragging. A transparent range input on top of it handles the
 * keyboard and assistive technology. Double-tap, or press Delete, to reset.
 */
export function RotaryKnob({ label, value, onChange }: RotaryKnobProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const drag = useRef<{ x: number; y: number; value: number } | null>(null);

  const reset = () => onChange(DEFAULT_VOLUME);
  const doubleTap = useDoubleTap(reset);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    // Stops text selection and keeps focus on the input.
    event.preventDefault();
    inputRef.current?.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, value };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const right = event.clientX - drag.current.x;
    // On touch screens a vertical swipe scrolls the page, so only sideways movement counts.
    const up = event.pointerType === "touch" ? 0 : drag.current.y - event.clientY;
    const next = clamp(drag.current.value + (right + up) / KNOB_TRAVEL_PX);
    onChange(Math.round(next * 100) / 100);
  };

  const endDrag = () => {
    drag.current = null;
  };

  // The browser cancels the pointer when a touch turns into a scroll.
  const cancelDrag = () => {
    if (drag.current) onChange(drag.current.value);
    endDrag();
  };

  return (
    <div
      className={styles.knob}
      style={{ "--angle": `${knobAngle(value)}deg` } as CSSProperties}
      {...doubleTap}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={cancelDrag}
    >
      <input
        ref={inputRef}
        type="range"
        className={styles.input}
        min={0}
        max={1}
        step={0.01}
        value={value}
        aria-label={label}
        aria-valuetext={`${Math.round(value * 100)}%`}
        aria-keyshortcuts="Delete"
        onChange={(event) => onChange(event.target.valueAsNumber)}
        onKeyDown={(event) => {
          if (event.key === "Delete" || event.key === "Backspace") reset();
        }}
      />
      <svg className={styles.ticks} viewBox="-50 -50 100 100" aria-hidden="true">
        {TICKS.map((angle) => (
          <line key={angle} y1="-49" y2="-44" transform={`rotate(${angle})`} />
        ))}
      </svg>
      <span className={styles.base} />
      <span className={styles.grip} />
      <span className={styles.cap} />
      <span className={styles.indicator} />
    </div>
  );
}
