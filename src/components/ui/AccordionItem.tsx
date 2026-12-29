"use client";

import { type ReactNode, useId, useState } from "react";
import styles from "./AccordionItem.module.css";

interface AccordionItemProps {
  title: string;
  subtitle: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

/** Each item owns its state, so any number can be open at once. */
export function AccordionItem({ title, subtitle, defaultOpen = false, children }: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div className={styles.item}>
      <h3 className={styles.heading}>
        <button
          type="button"
          id={buttonId}
          className={styles.trigger}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={styles.title}>{title}</span>{" "}
          <span className={styles.subtitle}>{subtitle}</span>
          <span className={styles.icon} aria-hidden="true" />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={styles.panel}
        data-open={open}
      >
        <div className={styles.clip}>
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </div>
  );
}
