"use client";

import { type RefObject, useRef } from "react";
import { useVinylRotation } from "@/hooks/useVinylRotation";
import { useVinylScratch } from "@/hooks/useVinylScratch";
import type { DeckInfo, RecordHandle } from "@/types/mixer";
import { VinylDisc } from "./VinylDisc";
import styles from "./VinylRecord.module.css";

interface VinylRecordProps {
  deck: DeckInfo;
  playing: boolean;
  /** For turning the record from a key or button. */
  handleRef: RefObject<RecordHandle | null>;
}

/**
 * A record that can be grabbed and turned. It is hidden from assistive technology, which has
 * buttons for the same thing under "Keyboard and button controls".
 */
export function VinylRecord({ deck, playing, handleRef }: VinylRecordProps) {
  const recordRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const rotation = useVinylRotation(recordRef, playing);
  const { grabbed, handlers } = useVinylScratch(deck.id, surfaceRef, rotation, handleRef);

  return (
    <div className={styles.platter} data-deck={deck.id} aria-hidden="true">
      <div ref={surfaceRef} className={styles.well} data-grabbed={grabbed} {...handlers}>
        <VinylDisc
          recordRef={recordRef}
          label={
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
          }
        >
          <span className={styles.contact} />
        </VinylDisc>
      </div>
    </div>
  );
}
