"use client";

import { useRef } from "react";
import { usePlatterSpin } from "@/hooks/usePlatterSpin";
import type { DeckInfo } from "@/types/mixer";
import styles from "./VinylRecord.module.css";

interface VinylRecordProps {
  deck: DeckInfo;
  playing: boolean;
}

/** Decorative. Only `.record` turns; the platter, light and spindle stay still. */
export function VinylRecord({ deck, playing }: VinylRecordProps) {
  const recordRef = useRef<HTMLDivElement>(null);
  usePlatterSpin(recordRef, playing);

  return (
    <div className={styles.platter} data-deck={deck.id} aria-hidden="true">
      <div className={styles.well}>
        <div ref={recordRef} className={styles.record}>
          <svg className={styles.label} viewBox="-50 -50 100 100">
            <circle r="50" className={styles.paper} />
            <circle r="46" className={styles.ring} />
            <circle r="19" className={styles.ring} />
            <text y="-25" className={styles.track}>
              {deck.track.toUpperCase()}
            </text>
            <text y="40" className={styles.letter}>
              {deck.id.toUpperCase()}
            </text>
            <path d="M-40 0h16M24 0h16" className={styles.ring} />
          </svg>
        </div>
        <span className={styles.light} />
        <span className={styles.spindle} />
      </div>
    </div>
  );
}
