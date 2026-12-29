import type { PressItem } from "@/types/content";
import { Button } from "./Button";
import styles from "./PressList.module.css";

export function PressList({ items }: { items: readonly PressItem[] }) {
  return (
    <ul className={styles.list}>
      {items.map(({ title, publication, url }) => (
        <li key={url}>
          <Button href={url} variant="text" arrow="up-right" external>
            {title}
          </Button>
          <p className={styles.publication}>{publication}</p>
        </li>
      ))}
    </ul>
  );
}
