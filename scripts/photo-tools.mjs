/** Shared by `npm run photos` and `npm run photos:import`. Originals are only ever read. */
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import sharp from "sharp";

export const PUBLIC_FOLDER = "public/images/hobbies";
/** Longest side of the version shown in the lightbox. */
const FULL_SIZE = 1800;
/** Widths of the smaller versions. Keep in step with src/lib/gallery.ts. */
const WIDTHS = [800, 240];
const FORMATS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"]);
/** iPhone photos. Only macOS can read them here, with its own converter. */
const HEIC = new Set([".heic", ".heif"]);
const canReadHeic = process.platform === "darwin";
/** Change this when the settings below change, so every photo is made again. */
const RECIPE = "1";

/** "Thor 02.JPG" becomes "thor-02". */
export function toName(file) {
  return path
    .parse(file)
    .name.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Saves three WebP copies and returns the size of the largest. WebP keeps transparency, and
 * sharp leaves out the camera's hidden data, including location, unless told otherwise.
 * `crop` (parts of the upright photo, from 0 to 1) and `maxSize` are explained in src/types/gallery.ts.
 */
export async function saveWebCopies(input, folder, name, { crop, maxSize = FULL_SIZE } = {}) {
  // autoOrient turns the picture the way the camera was held.
  const original = sharp(input, { autoOrient: true, failOn: "error" });
  const { format, autoOrient } = await original.metadata();
  // Screenshots have small text, which needs gentler compression than a photograph.
  const extra = format === "png" ? 8 : 0;
  if (crop) {
    const { width, height } = autoOrient;
    original.extract({
      left: Math.round(crop.left * width),
      top: Math.round(crop.top * height),
      width: Math.round(crop.width * width),
      height: Math.round(crop.height * height),
    });
  }
  const full = await original
    .clone()
    .resize({ width: maxSize, height: maxSize, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 + extra })
    .toBuffer({ resolveWithObject: true });
  const smaller = await Promise.all(
    WIDTHS.map((width) =>
      original
        .clone()
        // A tall photo may be narrower than this at its full size.
        .resize({ width, height: maxSize, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 78 + extra })
        .toBuffer(),
    ),
  );
  // Nothing is written until every copy is ready, so a damaged file cannot replace a good photo.
  await mkdir(folder, { recursive: true });
  await Promise.all([
    writeFile(path.join(folder, `${name}.webp`), full.data),
    ...smaller.map((data, i) => writeFile(path.join(folder, `${name}-${WIDTHS[i]}.webp`), data)),
  ]);
  return { width: full.info.width, height: full.info.height };
}

const hasCopies = (target, id) =>
  ["", ...WIDTHS.map((width) => `-${width}`)].every((end) =>
    existsSync(path.join(target, `${id}${end}.webp`)),
  );

/** Reads a photo. A HEIC becomes a JPEG in a temporary folder first; the original is not touched. */
export async function readPhoto(file) {
  if (!HEIC.has(path.extname(file).toLowerCase())) return readFile(file);
  const folder = await mkdtemp(path.join(tmpdir(), "heic-"));
  try {
    const jpeg = path.join(folder, "photo.jpg");
    const options = ["-s", "format", "jpeg", "-s", "formatOptions", "95"];
    await promisify(execFile)("/usr/bin/sips", [...options, file, "--out", jpeg]);
    return await readFile(jpeg);
  } finally {
    await rm(folder, { recursive: true });
  }
}

/**
 * Imports every photo in `source` that is in `known` (such as "cats/thor") or that `accepts`
 * recognizes, such as "cats/thor-04". `settings` gives the `crop` and `maxSize` of a photo, if any.
 * `readsHeic` is for the tests, which check both kinds of computer on either.
 * Returns the new manifest and what happened to each file.
 */
export async function importPhotos({
  source,
  target,
  known,
  accepts,
  manifest,
  settings = () => ({}),
  readsHeic = canReadHeic,
}) {
  const recognized = (id) => known.includes(id) || accepts(id);
  const folders = [...new Set(known.map((id) => path.posix.dirname(id)))];
  const report = { imported: [], unchanged: [], problems: [], missing: [], unlisted: [], unused: [] };
  const next = Object.fromEntries(
    Object.entries(manifest).filter(([id]) => hasCopies(target, id)),
  );

  const found = new Map();
  for (const folder of folders) {
    await mkdir(path.join(source, folder), { recursive: true });
    const files = await readdir(path.join(source, folder), { withFileTypes: true });
    for (const file of files.sort((a, b) => a.name.localeCompare(b.name))) {
      if (file.name.startsWith(".")) continue;
      const id = `${folder}/${toName(file.name)}`;
      const shown = `${folder}/${file.name}`;
      const extension = path.extname(file.name).toLowerCase();
      // The name comes before what this computer can read, so every system reports the same.
      if (!file.isFile() || !(FORMATS.has(extension) || HEIC.has(extension))) {
        report.problems.push(`${shown}: not a supported format. Export it as JPEG or PNG`);
      } else if (!recognized(id)) {
        const elsewhere = known.find((other) => path.posix.basename(other) === toName(file.name));
        if (elsewhere) {
          report.problems.push(`${shown}: belongs in ${path.posix.dirname(elsewhere)}/`);
        } else {
          report.unlisted.push(shown);
        }
      } else if (HEIC.has(extension) && !readsHeic) {
        report.problems.push(`${shown}: HEIC can only be read on a Mac. Export it as JPEG`);
      } else {
        found.set(id, [...(found.get(id) ?? []), file.name]);
      }
    }
  }
  for (const file of await readdir(source, { withFileTypes: true })) {
    if (file.isFile() && !file.name.startsWith(".")) {
      report.problems.push(`${file.name}: put it in one of the folders: ${folders.join(", ")}`);
    }
  }

  for (const [id, files] of found) {
    if (files.length > 1) {
      report.problems.push(`${id}: more than one file has this name (${files.join(", ")}). Keep one`);
      continue;
    }
    const folder = path.posix.dirname(id);
    const file = path.join(source, folder, files[0]);
    const input = await readFile(file);
    const { crop, maxSize } = settings(id);
    const recipe = crop || maxSize ? RECIPE + JSON.stringify({ crop, maxSize }) : RECIPE;
    const fingerprint = createHash("sha256").update(recipe).update(input).digest("hex").slice(0, 16);
    if (next[id]?.source === fingerprint) {
      report.unchanged.push(id);
      continue;
    }
    try {
      const copies = path.join(target, folder);
      const name = path.posix.basename(id);
      const size = await saveWebCopies(await readPhoto(file), copies, name, { crop, maxSize });
      next[id] = { ...size, source: fingerprint };
      report.imported.push({ id, ...size });
    } catch {
      report.problems.push(`${folder}/${files[0]}: could not be read. It may be damaged or misnamed`);
    }
  }

  report.missing = known.filter((id) => !next[id]);
  report.unused = Object.keys(next).filter((id) => !recognized(id));
  return { manifest: next, report };
}
