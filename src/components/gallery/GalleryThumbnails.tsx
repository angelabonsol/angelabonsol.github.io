import type { GalleryPhoto } from "@/types/gallery";
import { GalleryImage } from "./GalleryImage";
import styles from "./GalleryThumbnails.module.css";

interface GalleryThumbnailsProps {
  label: string;
  items: readonly { key: string; name: string; photo?: GalleryPhoto }[];
  /** First item in view, and how many are in view. */
  index: number;
  visible: number;
  onSelect: (index: number) => void;
  /** Shows short lines instead of pictures on desktop. */
  linesOnDesktop?: boolean;
}

export function GalleryThumbnails(props: GalleryThumbnailsProps) {
  const { label, items, index, visible, onSelect, linesOnDesktop } = props;
  return (
    <ul className={styles.thumbnails} aria-label={label} data-lines={linesOnDesktop}>
      {items.map(({ key, name, photo }, i) => (
        <li key={key}>
          <button
            type="button"
            aria-label={name}
            aria-current={i >= index && i < index + visible}
            onClick={() => onSelect(i)}
          >
            <span className={styles.image}>
              {photo ? <GalleryImage photo={photo} sizes="64px" decorative /> : name[0]}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
