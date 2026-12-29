import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { PressList } from "@/components/ui/PressList";
import { Timeline } from "@/components/ui/Timeline";
import { leadership } from "@/content/leadership";
import styles from "./Journey.module.css";
import { Subsection } from "./Subsection";

export function WomenInTech() {
  const { introduction, presidency, hackathon, photos, press } = leadership;
  return (
    <div className={styles.panel}>
      <p className={styles.introduction}>{introduction}</p>
      <div className={styles.halves}>
        <Subsection title={presidency.organization}>
          <div>
            <p className={styles.role}>{presidency.role}</p>
            <p>{presidency.school}</p>
            <p className="label">{presidency.period}</p>
          </div>
        </Subsection>
        <Subsection title={hackathon.organization}>
          <p className={styles.role}>{hackathon.role}</p>
          <Timeline entries={hackathon.timeline} />
        </Subsection>
      </div>
      <PhotoGallery photos={photos} />
      <Subsection title="Press">
        <PressList items={press} />
      </Subsection>
    </div>
  );
}
