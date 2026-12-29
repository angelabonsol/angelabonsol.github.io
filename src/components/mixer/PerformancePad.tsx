"use client";

import { type MouseEvent, type PointerEvent, useRef } from "react";
import styles from "./PerformancePad.module.css";

interface PerformancePadProps {
  label: string;
  /** How many times it has been hit, by any means. Each new hit plays the flash. */
  hits: number;
  onTrigger: () => void;
  disabled?: boolean;
}

export function PerformancePad({ label, hits, onTrigger, disabled }: PerformancePadProps) {
  const mouseHandled = useRef(false);

  // A mouse plays on press, like real hardware. Touch, keyboard and assistive technology
  // play on click, so starting a scroll on a pad does not set it off.
  const onPointerDown = (event: PointerEvent) => {
    mouseHandled.current = event.pointerType === "mouse" && event.button === 0;
    if (mouseHandled.current) onTrigger();
  };
  const onClick = (event: MouseEvent) => {
    const alreadyPlayed = mouseHandled.current && event.detail > 0;
    mouseHandled.current = false;
    if (!alreadyPlayed) onTrigger();
  };

  return (
    <button
      type="button"
      className={styles.pad}
      aria-label={label}
      disabled={disabled}
      onPointerDown={onPointerDown}
      onClick={onClick}
    >
      {/* A new key restarts the flash on every hit. */}
      <span key={hits} className={styles.face} data-hit={hits > 0}>
        <span className={styles.light} />
      </span>
    </button>
  );
}
