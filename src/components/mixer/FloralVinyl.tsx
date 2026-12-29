"use client";

import { useRef } from "react";
import { JumpLink } from "@/components/ui/JumpLink";
import { useIsPlaying } from "@/hooks/useMixerControls";
import { useVinylRotation } from "@/hooks/useVinylRotation";
import { BlossomLabel } from "./BlossomLabel";
import styles from "./FloralVinyl.module.css";
import { VinylDisc } from "./VinylDisc";

/** Much slower than a real record, because this one is only for looking at. */
const TURN_MS = 12_000;

/** A record that turns while the mixer plays, and leads back to it. It makes no sound. */
export function FloralVinyl({ className = "" }: { className?: string }) {
  const recordRef = useRef<HTMLDivElement>(null);
  useVinylRotation(recordRef, useIsPlaying(), TURN_MS);
  return (
    <JumpLink
      href="/#music"
      className={`${styles.vinyl} ${className}`}
      aria-label="Return to the interactive music mixer"
    >
      <VinylDisc recordRef={recordRef} label={<BlossomLabel />} />
    </JumpLink>
  );
}
