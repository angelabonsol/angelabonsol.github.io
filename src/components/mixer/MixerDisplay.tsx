import { BPM } from "@/lib/mixer/constants";
import { ROSE_K } from "@/lib/visualization/constants";
import { FlowerVisualizer } from "./FlowerVisualizer";
import styles from "./MixerDisplay.module.css";

const AXIS_MARKS = [-40, -30, -20, -10, 10, 20, 30, 40];

export function MixerDisplay() {
  return (
    <div className={styles.frame}>
      <div className={styles.screen}>
        <svg className={styles.plot} viewBox="-50 -50 100 100" aria-hidden="true">
          <circle r="46" />
          <circle r="30.7" />
          <circle r="15.3" />
          <path d="M-50 0H50M0-50V50" />
          <path d={AXIS_MARKS.map((m) => `M${m}-1.2v2.4M-1.2 ${m}h2.4`).join("")} className={styles.marks} />
        </svg>
        <FlowerVisualizer />
        <p className={styles.bpm}>
          <strong>{BPM}</strong> BPM
        </p>
        <p className={styles.k} aria-hidden="true">
          k={ROSE_K}
        </p>
        <p className={styles.formula} aria-hidden="true">
          r = a cos({ROSE_K}θ)
        </p>
        <span className={styles.glass} />
      </div>
    </div>
  );
}
