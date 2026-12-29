import type { TimelineEntry } from "@/types/content";
import styles from "./Timeline.module.css";

export function Timeline({ entries }: { entries: readonly TimelineEntry[] }) {
  return (
    <ol className={styles.timeline}>
      {entries.map(({ period, title }) => (
        <li key={period} className={styles.entry}>
          <span className="label">{period}</span>
          <span className={styles.title}>{title}</span>
        </li>
      ))}
    </ol>
  );
}
