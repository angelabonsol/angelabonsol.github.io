import type { MathTopic } from "@/content/music";
import { CrossfadeDemo } from "./CrossfadeDemo";
import styles from "./MathTopics.module.css";
import { RoseCurveDemo } from "./RoseCurveDemo";

const DEMOS = { geometry: <RoseCurveDemo />, mixing: <CrossfadeDemo />, motion: null, beat: null };

export function MathTopics({ topics }: { topics: readonly MathTopic[] }) {
  return (
    <div className={styles.topics}>
      {topics.map(({ id, title, formulas, paragraphs, table }) => (
        <section key={id} className={styles.topic} aria-labelledby={`math-${id}`}>
          <h3 id={`math-${id}`} className={styles.title}>
            {title}
          </h3>
          <div className={styles.text}>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className={styles.aside}>
            <ul className={styles.formulas}>
              {formulas.map(({ text, spoken }) => (
                <li key={text}>
                  <span role="math" aria-label={spoken}>
                    {text}
                  </span>
                </li>
              ))}
            </ul>
            {DEMOS[id]}
            {table && (
              <dl className={styles.table} aria-label={table.label}>
                {table.rows.map(([term, meaning]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{meaning}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
