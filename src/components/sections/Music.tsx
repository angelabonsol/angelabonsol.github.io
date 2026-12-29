import { DJConsole } from "@/components/mixer/DJConsole";
import { MathExplanation } from "@/components/mixer/MathExplanation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { music } from "@/content/music";
import { getSection } from "@/content/sections";
import styles from "./Music.module.css";

export function Music() {
  const { introduction, explanation } = music;
  return (
    <>
      <Section {...getSection("music")} className={styles.music}>
        <DJConsole introduction={introduction} />
        <MathExplanation title={explanation.title}>
          <ul className={styles.topics}>
            {explanation.topics.map(({ title, formulas, text }) => (
              <li key={title} className={styles.topic}>
                <h3 className={styles.topicTitle}>{title}</h3>
                <ul className={styles.formulas}>
                  {formulas.map((formula) => (
                    <li key={formula}>{formula}</li>
                  ))}
                </ul>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </MathExplanation>
      </Section>
      <Container>
        <hr />
      </Container>
    </>
  );
}
