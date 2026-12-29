"use client";

import { toggleMotion, useDeviceReducedMotion, useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./SoundToggle.module.css";

/** Stops the flower and the records without stopping the music. */
export function MotionToggle() {
  const reduced = useReducedMotion();
  if (useDeviceReducedMotion()) return null;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={!reduced}
      className={styles.toggle}
      data-quiet="true"
      onClick={toggleMotion}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d={reduced ? "M6.5 4.5v11l9-5.5z" : "M6 4.5h2.5v11H6zM11.5 4.5H14v11h-2.5z"} />
      </svg>
      <span>
        Motion <span aria-hidden="true">{reduced ? "off" : "on"}</span>
      </span>
    </button>
  );
}
