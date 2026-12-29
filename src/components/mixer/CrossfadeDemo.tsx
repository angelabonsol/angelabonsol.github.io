"use client";

import { useState } from "react";
import { equalPowerGains } from "@/lib/audio/math";
import styles from "./Demo.module.css";
import { DemoSlider } from "./DemoSlider";

const WIDTH = 300;
const HEIGHT = 150;
const percent = (value: number) => `${Math.round(value * 100)}%`;

/** Plots a function of x, where both run from 0 to 1. */
function plot(f: (x: number) => number): string {
  const points = Array.from({ length: 61 }, (_, i) => {
    const x = i / 60;
    return `${Math.round(x * WIDTH)} ${Math.round((1 - f(x)) * HEIGHT * 10) / 10}`;
  });
  return `M${points.join("L")}`;
}

const GAIN_A = plot((x) => equalPowerGains(x).a);
const GAIN_B = plot((x) => equalPowerGains(x).b);
/** The combined power if both gains were straight lines instead. */
const STRAIGHT_POWER = plot((x) => (1 - x) ** 2 + x ** 2);

/** Both gains, and the power they add up to. Separate from the mixer's own crossfader. */
export function CrossfadeDemo() {
  const [position, setPosition] = useState(0.5);
  const { a, b } = equalPowerGains(position);
  const x = position * WIDTH;
  return (
    <figure className={styles.demo}>
      <svg
        className={styles.graph}
        viewBox={`-6 -8 ${WIDTH + 12} ${HEIGHT + 14}`}
        role="img"
        aria-label="Gain A falls along a cosine curve while gain B rises along a sine curve. Their combined power is a flat line. With straight-line gains, power would dip by half in the middle."
      >
        <path d={`M0 0V${HEIGHT}H${WIDTH}`} />
        <path d={STRAIGHT_POWER} className={styles.straight} />
        <path d={`M0 0H${WIDTH}`} className={styles.power} />
        <path d={GAIN_A} className={styles.gainA} />
        <path d={GAIN_B} className={styles.gainB} />
        <path d={`M${x} 0V${HEIGHT}`} className={styles.marker} />
        <circle cx={x} cy={(1 - a) * HEIGHT} r="5" className={styles.dotA} />
        <circle cx={x} cy={(1 - b) * HEIGHT} r="5" className={styles.dotB} />
      </svg>
      <figcaption>
        <dl className={styles.legend}>
          <div data-line="a">
            <dt>Gain A</dt>
            <dd>{percent(a)}</dd>
          </div>
          <div data-line="b">
            <dt>Gain B</dt>
            <dd>{percent(b)}</dd>
          </div>
          <div data-line="power">
            <dt>Total power</dt>
            <dd>{percent(a * a + b * b)}</dd>
          </div>
          <div data-line="straight">
            <dt>With straight lines</dt>
            <dd>{percent((1 - position) ** 2 + position ** 2)}</dd>
          </div>
        </dl>
      </figcaption>
      <DemoSlider
        label={`x = ${position.toFixed(2)}`}
        min={0}
        max={1}
        step={0.01}
        value={position}
        valueText={`x = ${position.toFixed(2)}. Gain A ${percent(a)}, gain B ${percent(b)}`}
        onChange={setPosition}
      />
    </figure>
  );
}
