import { PhotoStrip } from "@/components/gallery/PhotoStrip";
import { PressList } from "@/components/ui/PressList";
import { Timeline } from "@/components/ui/Timeline";
import { leadership } from "@/content/leadership";
import styles from "./Journey.module.css";

export function WomenInTech() {
  const { introduction, groups, press } = leadership;
  return (
    <div className={styles.panel}>
      <p className={styles.introduction}>{introduction}</p>
      {groups.map(({ title, entries, note, album }) => (
        <div key={title} className={`${styles.columns} ${styles.group}`}>
          <h4 className={styles.subheading}>{title}</h4>
          <div className={styles.subsection}>
            <Timeline entries={entries} />
            {note && <p>{note}</p>}
            {album && <PhotoStrip album={album} />}
          </div>
        </div>
      ))}
      <div className={`${styles.columns} ${styles.group}`}>
        <h4 className={styles.subheading}>Press</h4>
        <PressList items={press} />
      </div>
    </div>
  );
}
