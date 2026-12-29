/**
 * Prepares single photographs for the Off the Clock gallery:
 *
 *   npm run photos -- <category> <file> [more files]
 *   npm run photos -- art ~/Desktop/tulips.jpg
 *
 * Each file becomes three WebP copies in public/images/hobbies/<category>/. Afterwards it prints
 * the lines to add to src/content/hobbies.ts. To import many at once, see import-photos.mjs.
 */
import path from "node:path";
import { PUBLIC_FOLDER, readPhoto, saveWebCopies, toName } from "./photo-tools.mjs";

const [category, ...files] = process.argv.slice(2);
if (!category || !/^[a-z-]+$/.test(category) || files.length === 0) {
  console.error("Usage: npm run photos -- <category> <file> [more files]");
  process.exit(1);
}

for (const file of files) {
  const name = toName(file);
  const folder = path.join(PUBLIC_FOLDER, category);
  const { width, height } = await saveWebCopies(await readPhoto(file), folder, name);
  console.log(`photo("${category}/${name}", ${width}, ${height}, "Caption", "Description"),`);
}
