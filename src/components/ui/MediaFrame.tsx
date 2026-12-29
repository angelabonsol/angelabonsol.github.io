import Image from "next/image";
import type { ImageSlot } from "@/types/content";
import styles from "./MediaFrame.module.css";

interface MediaFrameProps {
  slot: ImageSlot;
  className?: string;
}

/** Shows a slot's image, or a labeled placeholder of the same shape until there is one. */
export function MediaFrame({ slot, className = "" }: MediaFrameProps) {
  const { image, placeholder } = slot;
  if (image) {
    return <Image {...image} alt={image.alt} className={`${styles.frame} ${className}`} />;
  }
  return (
    <div className={`${styles.frame} ${styles.placeholder} ${className}`}>
      <p className="label">{placeholder}</p>
    </div>
  );
}
