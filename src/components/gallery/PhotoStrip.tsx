"use client";

import dynamic from "next/dynamic";
import { type CSSProperties, useState } from "react";
import type { PhotoAlbum } from "@/types/gallery";
import { GalleryImage } from "./GalleryImage";
import styles from "./PhotoStrip.module.css";

/** Downloaded when a photo is first opened. */
const PhotoLightbox = dynamic(() => import("./PhotoLightbox").then((file) => file.PhotoLightbox));

/**
 * Any number of photos, upright or wide. Desktop fills rows of equal height, and phones swipe
 * through one row. Shows nothing without photos.
 */
export function PhotoStrip({ album }: { album: PhotoAlbum }) {
  const { title, photos } = album;
  const [opened, setOpened] = useState<number | null>(null);
  if (photos.length === 0) return null;

  return (
    <>
      <ul className={styles.strip} aria-label={`${title} photographs`}>
        {photos.map((photo, index) => {
          const { src, width, height } = photo.image;
          // Very long or tall photos are cropped a little, to leave room for the others.
          const ratio = Math.min(1.8, Math.max(0.67, width / height));
          return (
            <li key={src} style={{ "--ratio": ratio.toFixed(3) } as CSSProperties}>
              <button type="button" aria-haspopup="dialog" onClick={() => setOpened(index)}>
                <span className="visually-hidden">Open photograph: </span>
                <GalleryImage photo={photo} sizes={`${Math.ceil(ratio * 12)}rem`} />
              </button>
              <p className={styles.caption}>
                {photo.note && <span className="label">{photo.note}</span>}
                {photo.caption}
              </p>
            </li>
          );
        })}
      </ul>
      {opened !== null && (
        <PhotoLightbox album={album} start={opened} onClose={() => setOpened(null)} />
      )}
    </>
  );
}
