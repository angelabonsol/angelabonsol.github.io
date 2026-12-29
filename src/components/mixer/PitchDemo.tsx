"use client";

import { useState } from "react";
import { midiToFrequency } from "@/lib/audio/math";
import styles from "./Demo.module.css";
import { DemoSlider } from "./DemoSlider";

const WIDTH = 300;
const HEIGHT = 130;
/** How much time the drawing covers. */
const SECONDS = 0.02;
const NAMES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];

/** Rounded, so the server and browser write the same path. */
function createWave(frequency: number): string {
  const points = Array.from({ length: 301 }, (_, i) => {
    const angle = 2 * Math.PI * frequency * SECONDS * (i / 300);
    return `${i} ${Math.round((1 - Math.sin(angle)) * HEIGHT * 5) / 10}`;
  });
  return `M${points.join("L")}`;
}

/** A silent wave for each note. The same function tunes the mixer's instruments. */
export function PitchDemo() {
  const [note, setNote] = useState(57);
  const frequency = midiToFrequency(note);
  const hertz = `${frequency.toFixed(1)} Hz`;
  const name = `${NAMES[note % 12]}${Math.floor(note / 12) - 1}`;
  return (
    <figure className={styles.demo}>
      <svg
        className={styles.graph}
        viewBox={`-6 -8 ${WIDTH + 12} ${HEIGHT + 16}`}
        role="img"
        aria-label={`The sound wave of the note ${name}, repeating ${Math.round(frequency)} times a second`}
      >
        <path d={`M0 0V${HEIGHT}M0 ${HEIGHT / 2}H${WIDTH}`} />
        <path d={createWave(frequency)} className={styles.gainA} />
      </svg>
      <figcaption>
        <dl className={styles.values}>
          <div>
            <dt>Note</dt>
            <dd>{name}</dd>
          </div>
          <div>
            <dt>Frequency</dt>
            <dd>{hertz}</dd>
          </div>
          <div>
            <dt>One wave</dt>
            <dd>{(1000 / frequency).toFixed(1)} ms</dd>
          </div>
          <div>
            <dt>Time shown</dt>
            <dd>{SECONDS * 1000} ms</dd>
          </div>
        </dl>
      </figcaption>
      <DemoSlider
        label={`note = ${note}`}
        min={36}
        max={81}
        step={1}
        value={note}
        valueText={`Note ${note}, ${name}, ${hertz}`}
        onChange={setNote}
      />
    </figure>
  );
}
