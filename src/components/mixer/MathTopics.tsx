import type { ReactNode } from "react";
import type { MathTopic } from "@/content/music";
import { BeatDemo } from "./BeatDemo";
import { CrossfadeDemo } from "./CrossfadeDemo";
import { MathTabs } from "./MathTabs";
import styles from "./MathTopics.module.css";
import { PitchDemo } from "./PitchDemo";
import { RoseCurveDemo } from "./RoseCurveDemo";
import { VinylPhysicsDemo } from "./VinylPhysicsDemo";

const DEMOS: Record<MathTopic["id"], ReactNode> = {
  geometry: <RoseCurveDemo />,
  motion: <PitchDemo />,
  mixing: <CrossfadeDemo />,
  beat: <BeatDemo />,
  vinyl: <VinylPhysicsDemo />,
};

interface MathTopicsProps {
  title: string;
  introduction: string;
  topics: readonly MathTopic[];
}

/** The mathematics of the console: an explanation and a demonstration for each topic. */
export function MathTopics({ title, introduction, topics }: MathTopicsProps) {
  return (
    <section className={styles.root} aria-labelledby="math-heading">
      <header>
        <h3 id="math-heading" className={styles.heading}>
          {title}
          <span className="stop">.</span>
        </h3>
        <p className={styles.introduction}>{introduction}</p>
      </header>
      <MathTabs
        labelledBy="math-heading"
        tabs={topics.map((topic) => ({
          id: topic.id,
          title: topic.title,
          content: <Topic topic={topic} />,
        }))}
      />
    </section>
  );
}

function Topic({ topic }: { topic: MathTopic }) {
  const { id, formulas, paragraphs, inTheCode, table } = topic;
  return (
    <div className={styles.topic}>
      <div className={styles.text}>
        <ul className={styles.formulas}>
          {formulas.map(({ text, spoken }) => (
            <li key={text}>
              <span role="math" aria-label={spoken}>
                {text}
              </span>
            </li>
          ))}
        </ul>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className={styles.code}>
          <h4 className="label">In the code</h4>
          <p>{inTheCode}</p>
        </div>
      </div>
      <div className={styles.aside}>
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
    </div>
  );
}
