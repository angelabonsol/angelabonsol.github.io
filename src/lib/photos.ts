import type { GalleryPhoto, PhotoDetails } from "@/types/gallery";
import { photoManifest } from "../content/photoManifest.ts";
import { photoDetails } from "../content/photos.ts";

const listed = Object.keys(photoDetails);
/** Places for exactly one photo, so numbered ones have nowhere to go. */
const SINGLE = /^(about|floramorie)\//;

/** "cats/thor-02" and "cats/thor" are both "cats/thor". A year, such as -2020, is not a number. */
const family = (id: string) => id.replace(/-\d{1,2}$/, "");

/**
 * The words for a photo. A numbered photo that is not listed, such as "cats/thor-04", borrows them
 * from the first photo of its family. Undefined for a name that is not recognized.
 */
export function findDetails(id: string): PhotoDetails | undefined {
  const own = photoDetails[id];
  if (own || SINGLE.test(id) || family(id) === id) return own;
  const relative = photoDetails[listed.find((other) => family(other) === family(id)) ?? ""];
  if (!relative) return undefined;
  const number = Number(id.slice(id.lastIndexOf("-") + 1));
  return { caption: relative.caption, note: relative.note, alt: `${relative.alt}, photograph ${number}` };
}

/** An imported photograph such as "cats/thor", or undefined until it has been imported. */
export function findPhoto(id: string): GalleryPhoto | undefined {
  const details = findDetails(id);
  const size = photoManifest[id];
  if (!details || !size) return undefined;
  const { caption, note, alt, position, widePosition } = details;
  const { width, height } = size;
  const src = `/images/hobbies/${id}.webp`;
  return { caption, note, image: { src, width, height, alt, position, widePosition } };
}

/** Puts imported photos that are not listed after the last listed photo of their family. */
export function inOrder(imported: readonly string[]): string[] {
  const extra = imported.filter((id) => !photoDetails[id]).sort();
  return listed.flatMap((id, index) => {
    const isLast = !listed.some((other, i) => i > index && family(other) === family(id));
    return isLast ? [id, ...extra.filter((other) => family(other) === family(id))] : [id];
  });
}

/** Every imported photograph whose name starts with one of these, such as "cats/". */
export function photosFrom(...starts: string[]): GalleryPhoto[] {
  return inOrder(Object.keys(photoManifest))
    .filter((id) => starts.some((start) => id.startsWith(start)))
    .flatMap((id) => findPhoto(id) ?? []);
}
