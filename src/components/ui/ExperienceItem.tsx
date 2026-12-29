import type { Experience } from "@/types/content";
import styles from "./ExperienceItem.module.css";
import { PressList } from "./PressList";
import { TechList } from "./TechList";
import { Timeline } from "./Timeline";

export function ExperienceItem({ experience }: { experience: Experience }) {
  const { position, organization, duration, assignments } = experience;
  const { description, technologies, press } = experience;
  return (
    <article className={styles.item}>
      <p className={`label ${styles.duration}`}>{duration}</p>
      <div className={styles.body}>
        <h5 className={styles.position}>{position}</h5>
        <dl className={styles.facts}>
          <div>
            <dt className="label">{organization.label}</dt>
            <dd>{organization.name}</dd>
          </div>
        </dl>
        {description && <p className={styles.description}>{description}</p>}
        {assignments && <Timeline entries={assignments} headingLevel={6} />}
        {technologies && <TechList items={technologies} />}
        {press && <PressList items={press} />}
      </div>
    </article>
  );
}
