import { Section } from "@/components/ui/Section";
import { education } from "@/content/education";
import styles from "./Education.module.css";

export function Education() {
  return (
    <Section id="education" title="Education">
      <ul>
        {education.map(({ degree, honors, school, year }) => (
          <li key={degree} className={styles.entry}>
            <h3 className={styles.degree}>{degree}</h3>
            <p className={styles.year}>{year}</p>
            <p className={styles.details}>
              <strong className={styles.honors}>{honors}</strong>
              <span>{school}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
