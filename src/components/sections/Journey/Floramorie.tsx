import { Button } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { TechList } from "@/components/ui/TechList";
import { floramorie } from "@/content/floramorie";
import styles from "./Journey.module.css";

export function Floramorie() {
  const { role, introduction, status, preview, technologies, divisions, website } = floramorie;
  return (
    <div className={styles.panel}>
      {preview.image ? (
        <a href={website.href} target="_blank" rel="noopener" className={styles.browser}>
          <span className={styles.browserBar} aria-hidden="true">
            {new URL(website.href).hostname}
          </span>
          <ResponsiveImage
            image={preview.image}
            sizes="(min-width: 1280px) 72rem, 100vw"
            className={styles.screenshot}
          />
          <span className="visually-hidden">(opens in a new tab)</span>
        </a>
      ) : (
        <MediaFrame slot={preview} className={styles.floramoriePreview} />
      )}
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
