import { MediaFrame } from "@/components/ui/MediaFrame";
import { Section } from "@/components/ui/Section";
import { about } from "@/content/about";
import { getSection } from "@/content/sections";
import styles from "./About.module.css";

export function About() {
  const { lead, paragraphs, signature, photo } = about;
  return (
    <Section {...getSection("about")}>
      <div className={styles.columns}>
        <MediaFrame slot={photo} className={styles.photo} />
        <div className={styles.copy}>
          <p className={styles.lead}>{lead}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className={styles.signature} aria-hidden="true">
            {signature}
          </p>
        </div>
      </div>
    </Section>
  );
}
