import type { ImageSlot } from "@/types/content";
import { MediaFrame } from "./MediaFrame";
import styles from "./PhotoGallery.module.css";

/** Lays out any number of photos; the columns adapt to the space available. */
export function PhotoGallery({ photos }: { photos: readonly ImageSlot[] }) {
  return (
    <ul className={styles.gallery}>
      {photos.map((photo, index) => (
        <li key={photo.image?.src ?? index}>
          <MediaFrame slot={photo} />
        </li>
      ))}
    </ul>
  );
}
