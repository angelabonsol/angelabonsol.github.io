"use client";

import type { CSSProperties } from "react";
import { useDoubleTap } from "@/hooks/useDoubleTap";
import { useRecentChange } from "@/hooks/useRecentChange";
import { DEFAULT_CROSSFADE } from "@/lib/mixer/constants";
import styles from "./Crossfader.module.css";

interface CrossfaderProps {
  /** 0 is all Deck A, 1 is all Deck B. */
  value: number;
  onChange: (value: number) => void;
}

const TICKS = Array.from({ length: 21 }, (_, i) => i);

function describe(value: number) {
  const b = Math.round(value * 100);
  return b === 50 ? "Center" : `Deck A ${100 - b}%, Deck B ${b}%`;
}

/**
 * A real range input, made transparent, sits over the drawn track and handle. Double-tap, or
 * press Delete, to center it.
 */
export function Crossfader({ value, onChange }: CrossfaderProps) {
  const reset = () => onChange(DEFAULT_CROSSFADE);
  const doubleTap = useDoubleTap(reset);
  const changing = useRecentChange(value);
  const b = Math.round(value * 100);
  return (
    <div className={styles.crossfader} style={{ "--value": value } as CSSProperties}>
      <div className={styles.scale} aria-hidden="true">
        <span className={styles.letter}>A</span>
        <svg className={styles.ticks}>
          {TICKS.map((i) => (
            <line
              key={i}
              className={i === 10 ? styles.center : undefined}
              x1={`${i * 5}%`}
              x2={`${i * 5}%`}
              y1={i === 10 ? 0 : i % 5 === 0 ? 4 : 8}
              y2={14}
            />
          ))}
        </svg>
        <span className={styles.letter}>B</span>
        <span className={styles.readout} data-visible={changing}>
          {100 - b}% / {b}%
        </span>
      </div>
      <div className={styles.slider}>
        <span className={styles.track} />
        <input
          type="range"
          className={styles.input}
          min={0}
          max={1}
          step={0.01}
          value={value}
          aria-label="Crossfader"
          aria-valuetext={describe(value)}
          aria-keyshortcuts="Delete"
          {...doubleTap}
          onChange={(event) => onChange(event.target.valueAsNumber)}
          onKeyDown={(event) => {
            if (event.key === "Delete" || event.key === "Backspace") reset();
          }}
        />
        <span className={styles.handle} />
      </div>
    </div>
  );
}
