"use client";

import { useEffect, useRef } from "react";
import { useSnapTrack } from "@/hooks/useSnapTrack";
import { formatPosition } from "@/lib/gallery";
import type { PhotoAlbum } from "@/types/gallery";
import { DialogHeader } from "./DialogHeader";
import { GalleryControls } from "./GalleryControls";
import { GalleryImage } from "./GalleryImage";
import { GalleryThumbnails } from "./GalleryThumbnails";
import styles from "./PhotoLightbox.module.css";

interface PhotoLightboxProps {
  album: PhotoAlbum;
  /** The photo to open with. */
  start?: number;
  onClose: () => void;
}

/**
 * A native modal dialog. The browser keeps focus inside it, closes it on Escape and returns
 * focus to the photo that opened it.
 */
export function PhotoLightbox({ album, start = 0, onClose }: PhotoLightboxProps) {
  const { title, description, photos, link } = album;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { ref, index, settled, goTo, stepBy } = useSnapTrack<HTMLUListElement>(
    photos.length,
    start,
  );
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    // Only now does the track have a width to scroll by.
    if (start > 0) goTo(start, "instant");
  }, [start, goTo]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.lightbox}
      aria-labelledby="lightbox-title"
      aria-describedby={description && "lightbox-description"}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        stepBy(event.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div className={styles.layout}>
        <DialogHeader id="lightbox" title={title} description={description} link={link} onClose={close} />
        {/* It scrolls, so it must be reachable by keyboard. */}
        <ul ref={ref} className={styles.track} aria-label="Photographs" tabIndex={0}>
          {photos.map((photo, i) => (
            <li key={photo.image.src} aria-hidden={i !== index}>
              {/* Neighbors load early, so a swipe never reveals an empty slide. */}
              {Math.abs(i - index) <= 1 && <GalleryImage photo={photo} sizes="100vw" whole />}
            </li>
          ))}
        </ul>
        <footer className={styles.footer}>
          <div className={styles.details}>
            <p className={styles.caption}>
              {photos[index]?.caption}
              {photos[index]?.note && <span className={styles.note}>{photos[index].note}</span>}
            </p>
            <p className={styles.position}>{formatPosition(index, photos.length)}</p>
            <GalleryControls
              previousLabel="Previous photo"
              nextLabel="Next photo"
              atStart={index === 0}
              atEnd={index === photos.length - 1}
              onPrevious={() => stepBy(-1)}
              onNext={() => stepBy(1)}
            />
          </div>
          <GalleryThumbnails
            label="Choose a photo"
            items={photos.map((photo) => ({
              key: photo.image.src,
              name: photo.caption,
              photo,
            }))}
            index={index}
            visible={1}
            onSelect={goTo}
          />
          <p className="visually-hidden" aria-live="polite">
            {settled !== null &&
              `${[photos[settled]?.caption, photos[settled]?.note].filter(Boolean).join(", ")}. Photo ${settled + 1} of ${photos.length}`}
          </p>
        </footer>
      </div>
    </dialog>
  );
}
