import type { ImageAsset } from "./content";

export interface GalleryPhoto {
  /** Shown under the photo. */
  caption: string;
  /** A few small words with the caption, such as the year. */
  note?: string;
  image: ImageAsset;
}

/** What the lightbox shows. */
export interface PhotoAlbum {
  title: string;
  description?: string;
  photos: readonly GalleryPhoto[];
  link?: { label: string; href: string };
}

export interface GalleryCategory extends PhotoAlbum {
  id: string;
  description: string;
  /** Defaults to the first photo. */
  cover?: GalleryPhoto;
  /** Lowest first. The first three are visible when the page opens on a desktop. */
  order: number;
  /** Opens a page of photos by subject, instead of the lightbox. */
  groups?: readonly PhotoAlbum[];
  /** Remembered below the groups, and never counted among them. */
  memorial?: PhotoAlbum;
  /** Unpublished categories stay in the file but not on the page. */
  published: boolean;
}

/** The words that belong to an imported photograph. */
export interface PhotoDetails {
  caption: string;
  /** What the photo shows, for people who cannot see it. */
  alt: string;
  note?: string;
  /** CSS object-position: which part to keep where the photo is cropped. */
  position?: string;
  /** The same for screens from 768px, when it differs. */
  widePosition?: string;
  /** Imports only this part of the upright photo. Each number is a share of it, from 0 to 1. */
  crop?: { left: number; top: number; width: number; height: number };
  /** Longest side in pixels, when smaller than usual. Keeps names on badges from being readable. */
  maxSize?: number;
  /** Not expected yet, so the import does not report it as missing. */
  later?: true;
}

/** `source` identifies the original file, so an unchanged photo is not made again. */
export type PhotoManifest = Record<string, { width: number; height: number; source: string }>;
