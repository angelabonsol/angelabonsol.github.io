import type { ReactNode, RefObject } from "react";
import styles from "./VinylDisc.module.css";

interface VinylDiscProps {
  /** The part that turns. */
  recordRef: RefObject<HTMLDivElement | null>;
  label: ReactNode;
  /** Drawn over the vinyl and under the spindle. */
  children?: ReactNode;
}

/**
 * The material of a record: grooves, light and spindle. Only the vinyl and its label turn; the
 * light stays where the lamp is. Used by both decks and the record beside "Let's connect". Its
 * parent sets the size, and `--groove` sets the spacing of the grooves.
 */
export function VinylDisc({ recordRef, label, children }: VinylDiscProps) {
  return (
    <>
      <div ref={recordRef} className={styles.record}>
        {label}
      </div>
      <span className={styles.light} />
      {children}
      <span className={styles.spindle} />
    </>
  );
}
