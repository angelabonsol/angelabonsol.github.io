"use client";

import { type ReactNode, useId, useState } from "react";
import styles from "./MathExplanation.module.css";

export function MathExplanation({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div className={styles.explanation}>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {title}
        <span className={styles.icon} aria-hidden="true">
          +
        </span>
      </button>
      <div id={panelId} className={styles.panel} data-open={open}>
        <div className={styles.clip}>{children}</div>
      </div>
    </div>
  );
}
