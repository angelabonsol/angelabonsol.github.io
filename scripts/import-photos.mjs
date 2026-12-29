/**
 * Imports the photographs in photo-imports/ that are listed in src/content/photos.ts:
 *
 *   npm run photos:import
 *
 * Safe to run any number of times. See docs/photo-import-guide.md.
 */
import { writeFile } from "node:fs/promises";
import { photoManifest } from "../src/content/photoManifest.ts";
import { photoDetails } from "../src/content/photos.ts";
import { findDetails } from "../src/lib/photos.ts";
import { importPhotos, PUBLIC_FOLDER } from "./photo-tools.mjs";

const { manifest, report } = await importPhotos({
  source: "photo-imports",
  target: PUBLIC_FOLDER,
  known: Object.keys(photoDetails),
  accepts: (id) => Boolean(findDetails(id)),
  manifest: photoManifest,
  settings: (id) => findDetails(id) ?? {},
});

const entries = Object.entries(manifest)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(
    ([id, { width, height, source }]) =>
      `  "${id}": { width: ${width}, height: ${height}, source: "${source}" },\n`,
  );
await writeFile(
  "src/content/photoManifest.ts",
  `import type { PhotoManifest } from "@/types/gallery";

/** Written by \`npm run photos:import\`. Do not edit it by hand. */
export const photoManifest: PhotoManifest = {${entries.length ? `\n${entries.join("")}` : ""}};
`,
);

const list = (title, lines) => {
  if (lines.length) console.log(`\n${title} (${lines.length})\n${lines.map((l) => `  ${l}`).join("\n")}`);
};
const { imported, unchanged, problems, missing, unlisted, unused } = report;

list(
  "Imported",
  imported.map(({ id, width, height }) => {
    const small =
      Math.max(width, height) < 1200 && id !== "about/signature" && !photoDetails[id]?.maxSize;
    return `${id}  ${width} x ${height}${small ? "  (small: may look soft)" : ""}`;
  }),
);
list("Already up to date", unchanged);
list("Problems", problems);
list("Not imported: names not recognized. See docs/photo-import-guide.md", unlisted);
list(
  "No longer recognized, but still in public/. Delete these copies",
  unused.map((id) => `${PUBLIC_FOLDER}/${id}*.webp`),
);
const isPlanned = (id) => !photoDetails[id]?.later;
list("Still missing, and hidden on the website", missing.filter(isPlanned));
const later = missing.length - missing.filter(isPlanned).length;
if (later) console.log(`\n${later} photos are planned for later. See docs/future-enhancements.md`);
if (imported.length) {
  console.log("\nNow check that each caption and alt in src/content/photos.ts matches its photo.\nA numbered photo without its own line borrows the words of the first one.");
}
