"use client";

import { type ReactNode, useId, useState } from "react";
import styles from "./Disclosure.module.css";

interface DisclosureProps {
  title: string;
  /** Smaller, for controls that should not compete with the page. */
  quiet?: boolean;
  children: ReactNode;
}

/** A centered text button that opens a panel below it. */
export function Disclosure({ title, quiet = false, children }: DisclosureProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div className={styles.disclosure} data-quiet={quiet}>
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
