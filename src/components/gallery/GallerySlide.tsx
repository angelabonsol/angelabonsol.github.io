import { formatPosition, getCover } from "@/lib/gallery";
import type { GalleryCategory } from "@/types/gallery";
import { GalleryImage } from "./GalleryImage";
import styles from "./GallerySlide.module.css";

interface GallerySlideProps {
  category: GalleryCategory;
  index: number;
  count: number;
  onOpen: () => void;
}

export function GallerySlide({ category, index, count, onOpen }: GallerySlideProps) {
  const cover = getCover(category);
  return (
    <li className={styles.slide}>
      <button type="button" className={styles.photo} aria-haspopup="dialog" onClick={onOpen}>
        <span className="visually-hidden">Open {category.title}: </span>
        {cover && <GalleryImage photo={cover} sizes="(min-width: 768px) 33vw, 100vw" />}
      </button>
      <div className={styles.caption}>
        <h3 className={styles.title}>{category.title}</h3>
        <p className={styles.position} aria-hidden="true">
          {formatPosition(index, count)}
        </p>
      </div>
    </li>
  );
}
