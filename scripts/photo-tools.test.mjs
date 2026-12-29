import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import sharp from "sharp";
import { importPhotos, toName } from "./photo-tools.mjs";

const known = ["cats/thor", "cats/thor-02", "about/signature", "about/headshot"];
const accepts = (id) => /^cats\/thor-\d\d$/.test(id);
let root, source, target;
const run = (manifest = {}) => importPhotos({ source, target, known, accepts, manifest });
const put = async (file, data) => {
  await mkdir(path.dirname(path.join(source, file)), { recursive: true });
  await writeFile(path.join(source, file), data);
};
const picture = (width, height, background = "#b92048") =>
  sharp({ create: { width, height, channels: 4, background } });
const jpeg = (width, height, color) => picture(width, height, color).jpeg().toBuffer();

before(async () => {
  root = await mkdtemp(path.join(tmpdir(), "photos-"));
  source = path.join(root, "in");
  target = path.join(root, "out");
});
after(() => rm(root, { recursive: true }));

test("names ignore capitals, spaces and the extension", () => {
  assert.equal(toName("Thor 02.JPG"), "thor-02");
  assert.equal(toName("new_york.jpeg"), "new-york");
});

test("an empty import folder reports everything as missing", async () => {
  const { manifest, report } = await run();
  assert.deepEqual(manifest, {});
  assert.deepEqual(report.missing, known);
  assert.ok(existsSync(path.join(source, "cats")));
});

test("a photo is turned upright, resized and cleaned, and its original is untouched", async () => {
  const original = await picture(2400, 1200)
    .jpeg()
    .withExif({ IFD0: { Make: "Camera" }, IFD3: { GPSLatitudeRef: "N", GPSLatitude: "40/1 42/1 0/1" } })
    .withMetadata({ orientation: 6 })
    .toBuffer();
  const camera = await sharp(original).metadata();
  assert.ok(camera.exif && camera.orientation === 6);
  await put("cats/Thor.JPG", original);

  const { manifest, report } = await run();
  assert.deepEqual(report.imported, [{ id: "cats/thor", width: 900, height: 1800 }]);
  assert.equal(manifest["cats/thor"].height, 1800);
  for (const [end, width] of [["", 900], ["-800", 800], ["-240", 240]]) {
    const copy = await sharp(path.join(target, `cats/thor${end}.webp`)).metadata();
    assert.equal(copy.width, width);
    assert.equal(copy.exif ?? copy.xmp ?? copy.iptc, undefined);
  }
  assert.deepEqual(await readFile(path.join(source, "cats/Thor.JPG")), original);
});

test("a photo can be cropped and kept small, and a new setting makes it again", async () => {
  const original = await picture(2000, 1000).jpeg().withMetadata({ orientation: 6 }).toBuffer();
  await put("about/headshot.jpg", original);
  const crop = { left: 0.1, top: 0.5, width: 0.8, height: 0.4 };
  const settings = (id) => (id === "about/headshot" ? { crop, maxSize: 600 } : {});
  const plain = await run();
  assert.deepEqual([plain.manifest["about/headshot"].width], [900]);
  const { manifest, report } = await importPhotos({
    source, target, known, accepts, manifest: plain.manifest, settings,
  });
  // Upright it is 1000 x 2000, so the crop is 800 x 800.
  assert.deepEqual(report.imported, [{ id: "about/headshot", width: 600, height: 600 }]);
  const medium = await sharp(path.join(target, "about/headshot-800.webp")).metadata();
  assert.equal(medium.width, 600);
  const again = await importPhotos({ source, target, known, accepts, manifest, settings });
  assert.ok(again.report.unchanged.includes("about/headshot"));
  await rm(path.join(source, "about/headshot.jpg"));
  for (const end of ["", "-800", "-240"]) await rm(path.join(target, `about/headshot${end}.webp`));
});

test("a PNG keeps its transparency", async () => {
  await put("about/signature.png", await picture(400, 100, "#00000000").png().toBuffer());
  await run();
  const file = path.join(target, "about/signature.webp");
  assert.equal((await sharp(file).stats()).isOpaque, false);
});

test("only new, changed or deleted photos are made again", async () => {
  const first = await run();
  const second = await run(first.manifest);
  assert.deepEqual(second.report.imported, []);
  assert.deepEqual(second.report.unchanged.sort(), ["about/signature", "cats/thor"]);

  await put("cats/Thor.JPG", await jpeg(1000, 800, "#123d2d"));
  await rm(path.join(target, "about/signature-240.webp"));
  const third = await run(second.manifest);
  assert.deepEqual(third.report.imported.map(({ id }) => id).sort(), ["about/signature", "cats/thor"]);
});

test("a published photo stays when its original is gone, but not when its copies are", async () => {
  const { manifest } = await run();
  await rm(path.join(source, "cats/Thor.JPG"));
  assert.ok((await run(manifest)).manifest["cats/thor"]);
  await rm(path.join(target, "cats/thor-800.webp"));
  const { manifest: next, report } = await run(manifest);
  assert.equal(next["cats/thor"], undefined);
  assert.ok(report.missing.includes("cats/thor"));
});

test("problems are reported, and never replace a good photo", async () => {
  await put("about/headshot.jpg", await jpeg(1200, 1500));
  const { manifest } = await run();
  const good = await readFile(path.join(target, "about/headshot.webp"));

  await put("about/headshot.jpg", (await jpeg(1200, 1500, "#ff0000")).subarray(0, 900));
  await put("cats/loki.HEIC", "not a photo");
  await put("cats/thor-02.gif", "not supported");
  await put("cats/signature.png", "wrong folder");
  await put("cats/thor-02.jpg", await jpeg(20, 20));
  await put("cats/thor-02.png", "same name");
  await put("cats/thor-03.jpg", await jpeg(20, 20));
  await put("cats/holiday.jpg", await jpeg(20, 20));
  await put("loose.jpg", "no folder");
  const { manifest: next, report } = await run(manifest);

  assert.deepEqual(next["about/headshot"], manifest["about/headshot"]);
  assert.deepEqual(await readFile(path.join(target, "about/headshot.webp")), good);
  for (const start of ["thor-02.gif", "signature.png", "cats/thor-02:", "loose.jpg", "headshot.jpg"]) {
    assert.equal(report.problems.filter((line) => line.includes(start)).length, 1, start);
  }
  assert.deepEqual(report.unlisted, ["cats/holiday.jpg", "cats/loki.HEIC"]);
  assert.ok(next["cats/thor-03"] && existsSync(path.join(target, "cats/thor-03.webp")));
});

for (const readsHeic of [true, false]) {
  const where = readsHeic ? "with" : "without";
  test(`a HEIC is judged by its name first, ${where} a converter`, async () => {
    const { report } = await importPhotos({ source, target, known, accepts, manifest: {}, readsHeic });
    assert.ok(report.unlisted.includes("cats/loki.HEIC"));
    assert.equal(report.problems.filter((line) => line.includes("loki")).length, 0);
  });

  test(`an unreadable HEIC never replaces a good photo, ${where} a converter`, async () => {
    await put("about/headshot.jpg", await jpeg(1200, 1500));
    const { manifest } = await run();
    const copies = ["", "-800", "-240"].map((end) => path.join(target, `about/headshot${end}.webp`));
    const good = await Promise.all(copies.map((file) => readFile(file)));

    // No system can read this, whether it has the converter or not.
    await rm(path.join(source, "about/headshot.jpg"));
    await put("about/headshot.HEIC", "not a photo");
    const again = { source, target, known, accepts, manifest, readsHeic };
    const { manifest: next, report } = await importPhotos(again);
    await rm(path.join(source, "about/headshot.HEIC"));

    const reported = report.problems.filter((line) => line.startsWith("about/headshot.HEIC: "));
    assert.equal(reported.length, 1);
    assert.match(reported[0], readsHeic ? /could not be read/ : /only be read on a Mac/);
    assert.deepEqual(next["about/headshot"], manifest["about/headshot"]);
    assert.deepEqual(await Promise.all(copies.map((file) => readFile(file))), good);
  });
}

test("a photo taken off the list is reported until its copies are deleted", async () => {
  await put("about/headshot.jpg", await jpeg(1200, 1500));
  const { manifest } = await run();
  const shorter = { source, target, accepts, known: known.filter((id) => id !== "about/headshot"), manifest };
  assert.deepEqual((await importPhotos(shorter)).report.unused, ["about/headshot"]);
});

const skip = process.platform !== "darwin" && "only macOS converts HEIC";
test("an iPhone HEIC is converted, turned upright and cleaned", { skip }, async () => {
  const jpg = path.join(root, "phone.jpg");
  await picture(1200, 600)
    .jpeg()
    .withExif({ IFD0: { Make: "Phone" }, IFD3: { GPSLatitudeRef: "N", GPSLatitude: "40/1 42/1 0/1" } })
    .withMetadata({ orientation: 6 })
    .toFile(jpg);
  const heic = path.join(source, "cats/thor-05.HEIC");
  execFileSync("/usr/bin/sips", ["-s", "format", "heic", jpg, "--out", heic], { stdio: "ignore" });
  const original = await readFile(heic);

  const { manifest } = await run();
  const { width, height } = manifest["cats/thor-05"];
  assert.ok(height > width, `${width} x ${height}`);
  const copy = await sharp(path.join(target, "cats/thor-05.webp")).metadata();
  assert.equal(copy.exif ?? copy.xmp, undefined);
  assert.deepEqual(await readFile(heic), original);
});
