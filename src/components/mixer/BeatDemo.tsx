"use client";

import { useState } from "react";
import { BPM } from "@/lib/mixer/constants";
import styles from "./Demo.module.css";
import { DemoSlider } from "./DemoSlider";

const WIDTH = 300;
/** How much time the ruler covers. */
const SECONDS = 10;

/** Where each beat falls in ten seconds. The mixer itself stays at its own tempo. */
export function BeatDemo() {
  const [bpm, setBpm] = useState(BPM);
  const beat = 60 / bpm;
  const beats = Array.from({ length: Math.floor(SECONDS / beat + 1e-9) + 1 }, (_, i) => i);
  const x = (seconds: number) => Math.round((seconds / SECONDS) * WIDTH * 10) / 10;
  const mark = (i: number, height: number) => `M${x(i * beat)} 70V${70 - height}`;
  return (
    <figure className={styles.demo}>
      <svg
        className={styles.graph}
        viewBox={`-6 -4 ${WIDTH + 12} 104`}
        role="img"
        aria-label={`Ten seconds of music at ${bpm} beats per minute, with a mark for each beat and a taller one for each bar`}
      >
        <path d={`M0 70H${WIDTH}`} />
        <path d={beats.filter((i) => i % 4).map((i) => mark(i, 34)).join("")} className={styles.beat} />
        <path d={beats.filter((i) => i % 4 === 0).map((i) => mark(i, 66)).join("")} className={styles.gainA} />
        {[0, 5, 10].map((second) => (
          <text
            key={second}
            x={x(second)}
            y="92"
            textAnchor={second === 0 ? "start" : second === SECONDS ? "end" : "middle"}
            className={styles.tick}
          >
            {second} s
          </text>
        ))}
      </svg>
      <figcaption>
        <dl className={styles.values}>
          <div>
            <dt>1 beat</dt>
            <dd>{beat.toFixed(3)} s</dd>
          </div>
          <div>
            <dt>1 bar</dt>
            <dd>{(beat * 4).toFixed(2)} s</dd>
          </div>
        </dl>
      </figcaption>
      <DemoSlider
        label={`BPM = ${bpm}`}
        min={60}
        max={160}
        step={1}
        value={bpm}
        valueText={`${bpm} beats per minute, ${beat.toFixed(3)} seconds per beat`}
        onChange={setBpm}
      />
    </figure>
  );
}
