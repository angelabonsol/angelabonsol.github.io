"use client";

import { type MouseEvent, type PointerEvent, useRef, useState } from "react";
import styles from "./PerformancePad.module.css";

interface PerformancePadProps {
  label: string;
  onTrigger: () => void;
  disabled?: boolean;
}

export function PerformancePad({ label, onTrigger, disabled }: PerformancePadProps) {
  const [hits, setHits] = useState(0);
  const mouseHandled = useRef(false);

  const trigger = () => {
    setHits((count) => count + 1);
    onTrigger();
  };

  // A mouse plays on press, like real hardware. Touch, keyboard and assistive technology
  // play on click, so starting a scroll on a pad does not set it off.
  const onPointerDown = (event: PointerEvent) => {
    mouseHandled.current = event.pointerType === "mouse" && event.button === 0;
    if (mouseHandled.current) trigger();
  };
  const onClick = (event: MouseEvent) => {
    const alreadyPlayed = mouseHandled.current && event.detail > 0;
    mouseHandled.current = false;
    if (!alreadyPlayed) trigger();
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
      <span key={hits} className={hits > 0 ? `${styles.light} ${styles.flash}` : styles.light} />
    </button>
  );
}
