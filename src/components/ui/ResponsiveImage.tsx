import type { CSSProperties } from "react";
import { preload } from "react-dom";
import { getSources } from "@/lib/gallery";
import type { ImageAsset } from "@/types/content";
import styles from "./ResponsiveImage.module.css";

interface ResponsiveImageProps {
  image: ImageAsset;
  /** How wide the image is on the page, as in the `sizes` attribute. */
  sizes: string;
  className?: string;
  /** For the first screen only: loads the image before anything else. */
  priority?: boolean;
  /** Leaves the description out. */
  decorative?: boolean;
}

/** An image in the smallest size that looks sharp. next/image cannot do this in a static export. */
export function ResponsiveImage(props: ResponsiveImageProps) {
  const { image, sizes, className, priority, decorative } = props;
  const { width, height, alt, position, widePosition = position } = image;
  const positions = { "--position": position, "--wide-position": widePosition } as CSSProperties;
  const { src, srcSet } = getSources(image);
  if (priority) {
    preload(src, {
      as: "image",
      fetchPriority: "high",
      ...(srcSet && { imageSrcSet: srcSet, imageSizes: sizes }),
    });
  }
  return (
    <picture className={styles.picture}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={srcSet && sizes}
        width={width}
        height={height}
        alt={decorative ? "" : alt}
        loading={priority ? undefined : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        // Synchronous decoding shows the photo together with the text, not a moment later.
        decoding={priority ? "sync" : "async"}
        className={`${position ? styles.positioned : ""} ${className ?? ""}`}
        style={position ? positions : undefined}
      />
    </picture>
  );
}
