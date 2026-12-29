"use client";

import { useState } from "react";
import { ROSE_K } from "@/lib/visualization/constants";
import { petalCount, rosePoints } from "@/lib/visualization/roseCurve";
import styles from "./Demo.module.css";
import { DemoSlider } from "./DemoSlider";

/** Whole numbers in a 200-unit drawing, so the server and browser write the same path. */
function createPath(k: number): string {
  const points = rosePoints(k).map(({ x, y }) => `${Math.round(x * 940)} ${Math.round(-y * 940)}`);
  return `M${points.join("L")}Z`;
}

/** Try any whole k. Separate from the mixer's own flower. */
export function RoseCurveDemo() {
  const [k, setK] = useState(ROSE_K);
  const petals = petalCount(k);
  const count = `${petals} ${petals === 1 ? "petal" : "petals"}`;
  return (
    <figure className={styles.demo}>
      <svg className={styles.rose} viewBox="-1000 -1000 2000 2000" role="img" aria-label={`Rose curve with ${count}`}>
        <circle r="940" />
        <path d="M-1000 0H1000M0-1000V1000" />
        <path d={createPath(k)} className={styles.petals} />
      </svg>
      <figcaption className={styles.readout}>
        <span>r = a cos({k === 1 ? "" : k}θ)</span>
        <strong>{count}</strong>
      </figcaption>
      <DemoSlider
        label={`k = ${k}`}
        min={1}
        max={8}
        step={1}
        value={k}
        valueText={`k = ${k}, ${count}`}
        onChange={setK}
      />
    </figure>
  );
}
