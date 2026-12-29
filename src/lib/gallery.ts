import type { ImageAsset } from "@/types/content";
import type { GalleryCategory, GalleryPhoto } from "@/types/gallery";

/** Widths of the smaller copies made by scripts/optimize-photos.mjs. */
export const SMALL_WIDTH = 800;
export const THUMBNAIL_WIDTH = 240;

/** The address of a smaller copy: "ube.webp" becomes "ube-800.webp". */
export function resized(src: string, width: number): string {
  return src.replace(/\.webp$/, `-${width}.webp`);
}

/** The `src` and `srcSet` of an image. Only pictures in /images/hobbies/ have smaller copies. */
export function getSources({ src, width }: ImageAsset): { src: string; srcSet?: string } {
  if (!src.startsWith("/images/hobbies/")) return { src };
  const small = resized(src, SMALL_WIDTH);
  return {
    src: small,
    srcSet: [
      `${resized(src, THUMBNAIL_WIDTH)} ${Math.min(THUMBNAIL_WIDTH, width)}w`,
      `${small} ${Math.min(SMALL_WIDTH, width)}w`,
      ...(width > SMALL_WIDTH ? [`${src} ${width}w`] : []),
    ].join(", "),
  };
}

export function getPublished(categories: readonly GalleryCategory[]): GalleryCategory[] {
  return categories
    .filter(({ published, photos }) => published && photos.length > 0)
    .sort((first, second) => first.order - second.order);
}

export function getCover({ cover, photos }: GalleryCategory): GalleryPhoto | undefined {
  return cover ?? photos[0];
}

/** "03 / 06" */
export function formatPosition(index: number, count: number): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(index + 1)} / ${pad(count)}`;
}

interface TrackSize {
  scrollLeft: number;
  /** Distance from the start of one slide to the start of the next. */
  step: number;
  width: number;
  count: number;
}

/** Which slide is first in view, and how many are in view. */
export function measureTrack({ scrollLeft, step, width, count }: TrackSize) {
  if (step <= 0) return { index: 0, visible: 1 };
  const visible = Math.min(count, Math.max(1, Math.round(width / step)));
  const index = Math.min(count - visible, Math.max(0, Math.round(scrollLeft / step)));
  return { index, visible };
}
