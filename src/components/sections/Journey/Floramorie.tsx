import { Button } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { TechList } from "@/components/ui/TechList";
import { floramorie } from "@/content/floramorie";
import styles from "./Journey.module.css";

export function Floramorie() {
  const { role, introduction, status, preview, technologies, divisions, website } = floramorie;
  return (
    <div className={styles.panel}>
      <MediaFrame slot={preview} className={styles.floramoriePreview} />
      <div className={styles.columns}>
        <div className={styles.stack}>
          <h4 className={styles.subheading}>{role}</h4>
          <p className="label">{status}</p>
        </div>
        <div className={styles.stack}>
          <p className={styles.introduction}>{introduction}</p>
          <TechList items={technologies} />
          <Button href={website.href} arrow="up-right" external>
            {website.label}
          </Button>
        </div>
      </div>
      <ul className={styles.divisions}>
        {divisions.map((division) => (
          <li key={division.name} className={styles.division}>
            <h4 className={styles.divisionName}>{division.name}</h4>
            <p>{division.description}</p>
            <p className="label">{division.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
