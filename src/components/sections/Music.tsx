import { DJConsole } from "@/components/mixer/DJConsole";
import { MathExplanation } from "@/components/mixer/MathExplanation";
import { MathTopics } from "@/components/mixer/MathTopics";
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
          <MathTopics topics={explanation.topics} />
        </MathExplanation>
      </Section>
      <Container>
        <hr />
      </Container>
    </>
  );
}
