import type { ReactNode } from "react";
import styles from "./Journey.module.css";

/** A titled block inside a journey category. */
export function Subsection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.subsection}>
      <h4 className={styles.subheading}>{title}</h4>
      {children}
    </div>
  );
}
