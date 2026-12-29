import { PhotoStrip } from "@/components/gallery/PhotoStrip";
import type { TimelineEntry } from "@/types/content";
import styles from "./Timeline.module.css";

interface TimelineProps {
  entries: readonly TimelineEntry[];
  headingLevel?: 5 | 6;
}

export function Timeline({ entries, headingLevel = 5 }: TimelineProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <ol className={styles.timeline}>
      {entries.map(({ period, title, role, place, description, album }) => (
        <li key={`${period} ${title}`} className={styles.entry}>
          <p className="label">{period}</p>
          <Heading className={styles.title}>{title}</Heading>
          {role && <p className={styles.role}>{role}</p>}
          {place && <p>{place}</p>}
          {description && <p className={styles.description}>{description}</p>}
          {album && album.photos.length > 0 && (
            <div className={styles.photos}>
              <PhotoStrip album={album} />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
