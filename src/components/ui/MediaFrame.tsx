import type { ImageSlot } from "@/types/content";
import styles from "./MediaFrame.module.css";
import { ResponsiveImage } from "./ResponsiveImage";

interface MediaFrameProps {
  slot: ImageSlot;
  /** How wide the image is on the page, as in the `sizes` attribute. */
  sizes?: string;
  className?: string;
}

/** Shows a slot's image. Without one, `npm run dev` marks the place and the website shows nothing. */
export function MediaFrame(props: MediaFrameProps) {
  const { slot, sizes = "(min-width: 768px) 50vw, 100vw", className = "" } = props;
  const { image, placeholder } = slot;
  if (image) {
    return <ResponsiveImage image={image} sizes={sizes} className={`${styles.frame} ${className}`} />;
  }
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className={`${styles.frame} ${styles.placeholder} ${className}`}>
      <p className="label">{placeholder}</p>
    </div>
  );
}
