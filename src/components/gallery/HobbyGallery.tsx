"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useSnapTrack } from "@/hooks/useSnapTrack";
import { getCover } from "@/lib/gallery";
import type { GalleryCategory } from "@/types/gallery";
import { GalleryControls } from "./GalleryControls";
import { GallerySlide } from "./GallerySlide";
import { GalleryThumbnails } from "./GalleryThumbnails";
import styles from "./HobbyGallery.module.css";

/** Downloaded when a photo is first opened. */
const PhotoLightbox = dynamic(() => import("./PhotoLightbox").then((file) => file.PhotoLightbox));

const AlbumDialog = dynamic(() => import("./AlbumDialog").then((file) => file.AlbumDialog));

/** One photo at a time on phones and three on desktop: the same list, sized by CSS. */
export function HobbyGallery({ categories }: { categories: readonly GalleryCategory[] }) {
  const count = categories.length;
  const { ref, index, visible, settled, goTo, stepBy } = useSnapTrack<HTMLUListElement>(count);
  const [openCategory, setOpenCategory] = useState<GalleryCategory | null>(null);

  const inView = categories.slice(settled ?? 0, (settled ?? 0) + visible);
  const announcement =
    settled === null
      ? ""
      : `${inView.map(({ title }) => title).join(", ")}. ${settled + 1} of ${count}`;

  return (
    <div className={styles.gallery}>
      <ul
        ref={ref}
        className={styles.track}
        aria-label="Hobbies"
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const buttons = [...event.currentTarget.querySelectorAll("button")];
          const current = buttons.findIndex((button) => button === event.target);
          const next = current + (event.key === "ArrowRight" ? 1 : -1);
          if (!buttons[next]) return;
          buttons[next].focus({ preventScroll: true });
          if (next < index) goTo(next);
          else if (next >= index + visible) goTo(next - visible + 1);
        }}
      >
        {categories.map((category, i) => (
          <GallerySlide
            key={category.id}
            category={category}
            index={i}
            count={count}
            onOpen={() => setOpenCategory(category)}
          />
        ))}
      </ul>
      <div className={styles.navigation}>
        <GalleryThumbnails
          label="Choose a hobby"
          items={categories.map((category) => ({
            key: category.id,
            name: category.title,
            photo: getCover(category),
          }))}
          index={index}
          visible={visible}
          onSelect={goTo}
          linesOnDesktop
        />
        <GalleryControls
          previousLabel="Previous hobbies"
          nextLabel="Next hobbies"
          atStart={index === 0}
          atEnd={index + visible >= count}
          onPrevious={() => stepBy(-visible)}
          onNext={() => stepBy(visible)}
        />
      </div>
      <p className="visually-hidden" aria-live="polite">
        {announcement}
      </p>
      {openCategory &&
        (openCategory.groups ? (
          <AlbumDialog category={openCategory} onClose={() => setOpenCategory(null)} />
        ) : (
          <PhotoLightbox album={openCategory} onClose={() => setOpenCategory(null)} />
        ))}
    </div>
  );
}
