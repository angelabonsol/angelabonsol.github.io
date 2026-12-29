import { DJConsole } from "@/components/mixer/DJConsole";
import { MathTopics } from "@/components/mixer/MathTopics";
import { Section } from "@/components/ui/Section";
import { music } from "@/content/music";
import { getSection } from "@/content/sections";
import styles from "./Music.module.css";

export function Music() {
  const { introduction, explanation } = music;
  return (
    <Section {...getSection("music")} className={styles.music}>
      <DJConsole introduction={introduction} />
      <MathTopics {...explanation} />
    </Section>
  );
}
