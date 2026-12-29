import { MediaFrame } from "@/components/ui/MediaFrame";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { Section } from "@/components/ui/Section";
import { about } from "@/content/about";
import { getSection } from "@/content/sections";
import styles from "./About.module.css";

export function About() {
  const { lead, paragraphs, languages, signature, signatureImage, photo } = about;
  return (
    <Section {...getSection("about")}>
      <div className={styles.columns}>
        <MediaFrame slot={photo} className={styles.photo} />
        <div className={styles.copy}>
          <p className={styles.lead}>{lead}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <dl className={styles.languages}>
            <dt className="label">Languages</dt>
            <dd>{languages.join(", ")}</dd>
          </dl>
          {signatureImage ? (
            <ResponsiveImage
              image={signatureImage}
              sizes="20rem"
              decorative
              className={styles.signatureImage}
            />
          ) : (
            <p className={styles.signature} aria-hidden="true">
              {signature}
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
