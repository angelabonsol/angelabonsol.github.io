import { getSources } from "@/lib/gallery";
import type { GalleryPhoto } from "@/types/gallery";
import styles from "./GalleryImage.module.css";

interface GalleryImageProps {
  photo: GalleryPhoto;
  /** How wide the image is on the page, as in the `sizes` attribute. */
  sizes: string;
  /** Shows the whole photo instead of filling the frame. */
  whole?: boolean;
  /** Leaves the description out where the same photo is already described nearby. */
  decorative?: boolean;
}

/** A photo that fills its frame, in the smallest size that looks sharp. */
export function GalleryImage({ photo: { image }, sizes, whole, decorative }: GalleryImageProps) {
  const { width, height, alt, position } = image;
  // A plain <img>, because next/image offers only one size in a static export.
  return (
    <picture className={styles.picture}>
      <img
        {...getSources(image)}
        sizes={sizes}
        width={width}
        height={height}
        alt={decorative ? "" : alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={whole ? styles.whole : styles.filled}
        style={{ objectPosition: whole ? undefined : position }}
      />
    </picture>
  );
}
