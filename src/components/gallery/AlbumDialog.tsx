"use client";

import { useEffect, useRef, useState } from "react";
import { getCover } from "@/lib/gallery";
import type { GalleryCategory, GalleryPhoto, PhotoAlbum } from "@/types/gallery";
import styles from "./AlbumDialog.module.css";
import { DialogHeader } from "./DialogHeader";
import { GalleryImage } from "./GalleryImage";
import { PhotoLightbox } from "./PhotoLightbox";
import { Sprig } from "./Sprig";

interface AlbumDialogProps {
  category: GalleryCategory;
  onClose: () => void;
}

/** A category with groups, such as one per cat. Each photo opens the lightbox on top. */
export function AlbumDialog({ category, onClose }: AlbumDialogProps) {
  const { title, description, photos, groups = [], memorial } = category;
  const cover = getCover(category);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState<{ album: PhotoAlbum; start: number } | null>(null);
  const open = (album: PhotoAlbum, photo: GalleryPhoto) =>
    setOpened({ album, start: album.photos.indexOf(photo) });

  useEffect(() => {
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  }, []);

  return (
    <>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="album-title"
        aria-describedby="album-description"
        onClose={onClose}
      >
        <div className={styles.header}>
          <DialogHeader
            id="album"
            title={title}
            description={description}
            onClose={() => dialogRef.current?.close()}
          />
        </div>
        <div className={styles.content}>
          {cover && (
            <PhotoButton
              photo={cover}
              sizes="(min-width: 1280px) 72rem, 100vw"
              className={styles.cover}
              onOpen={() => open({ title, photos }, cover)}
            />
          )}
          <div className={styles.groups}>
            {groups
              .filter((group) => group.photos.length > 0)
              .map((group) => (
                <section key={group.title} aria-label={group.title}>
                  <h3 className={styles.name}>{group.title}</h3>
                  <div className={styles.photos}>
                    {group.photos.map((photo) => (
                      <PhotoButton
                        key={photo.image.src}
                        photo={photo}
                        sizes="(min-width: 768px) 24rem, 100vw"
                        onOpen={() => open(group, photo)}
                      />
                    ))}
                  </div>
                </section>
              ))}
          </div>
          {memorial && memorial.photos.length > 0 && (
            <section className={styles.memorial} aria-labelledby="memorial-title">
              <Sprig className={styles.sprig} />
              <h3 id="memorial-title" className={styles.memorialTitle}>
                {memorial.title}.
              </h3>
              <p>{memorial.description}</p>
              <ul className={styles.remembered}>
                {memorial.photos.map((photo) => (
                  <li key={photo.image.src}>
                    <PhotoButton
                      photo={photo}
                      sizes="(min-width: 768px) 20rem, 80vw"
                      onOpen={() => open(memorial, photo)}
                    />
                    <h4 className={styles.name}>{photo.caption}</h4>
                    <p className={styles.dates}>{photo.note}</p>
                  </li>
                ))}
              </ul>
              <Sprig className={styles.sprig} />
            </section>
          )}
        </div>
      </dialog>
      {opened && <PhotoLightbox {...opened} onClose={() => setOpened(null)} />}
    </>
  );
}

interface PhotoButtonProps {
  photo: GalleryPhoto;
  sizes: string;
  className?: string;
  onOpen: () => void;
}

function PhotoButton({ photo, sizes, className = "", onOpen }: PhotoButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.photo} ${className}`}
      aria-haspopup="dialog"
      onClick={onOpen}
    >
      <span className="visually-hidden">Open photograph: </span>
      <GalleryImage photo={photo} sizes={sizes} />
    </button>
  );
}
