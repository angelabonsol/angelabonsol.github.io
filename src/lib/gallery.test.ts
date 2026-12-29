import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import sharp from "sharp";
import { hobbies } from "../content/hobbies.ts";
import { photoManifest } from "../content/photoManifest.ts";
import { photoDetails } from "../content/photos.ts";
import {
  formatPosition,
  getCover,
  getPublished,
  getSources,
  measureTrack,
  resized,
  SMALL_WIDTH,
  THUMBNAIL_WIDTH,
} from "./gallery.ts";
import { findDetails, findPhoto, inOrder, photosFrom } from "./photos.ts";

const category = hobbies[0]!;

test("only published categories with photos appear, in order", () => {
  const list = [
    { ...category, id: "empty", order: 0, photos: [] },
    { ...category, id: "last", order: 9 },
    { ...category, id: "hidden", order: 1, published: false },
    { ...category, id: "first", order: 2 },
  ];
  assert.deepEqual(
    getPublished(list).map(({ id }) => id),
    ["first", "last"],
  );
});

test("a category's cover is its first photo unless another is chosen", () => {
  const cover = { ...category.photos[0]!, caption: "Chosen" };
  assert.equal(getCover(category), category.photos[0]);
  assert.equal(getCover({ ...category, cover }), cover);
});

test("positions have two digits", () => {
  assert.equal(formatPosition(2, 6), "03 / 06");
});

test("the slide in view follows the scroll position, and stops at the last full view", () => {
  const phone = { step: 366, width: 350, count: 6 };
  assert.deepEqual(measureTrack({ ...phone, scrollLeft: 0 }), { index: 0, visible: 1 });
  assert.deepEqual(measureTrack({ ...phone, scrollLeft: 740 }), { index: 2, visible: 1 });
  const desktop = { step: 390, width: 1152, count: 6 };
  assert.deepEqual(measureTrack({ ...desktop, scrollLeft: 5000 }), { index: 3, visible: 3 });
  assert.deepEqual(measureTrack({ ...desktop, count: 2, scrollLeft: 0 }), { index: 0, visible: 2 });
  assert.deepEqual(measureTrack({ ...phone, step: 0, scrollLeft: 0 }), { index: 0, visible: 1 });
});

test("category ids are unique", () => {
  assert.equal(new Set(hobbies.map(({ id }) => id)).size, hobbies.length);
});

test("four hobbies are published, the cats first, and the hidden ones keep their content", () => {
  assert.deepEqual(
    getPublished(hobbies).map(({ id }) => id),
    ["cats", "art", "baking", "mixology"],
  );
  const hidden = hobbies.filter(({ published }) => !published).map(({ id }) => id);
  assert.deepEqual(hidden, ["music", "handmade"]);
});

test("Trixie and Jackie are remembered apart from the three cats", () => {
  const cats = hobbies.find(({ id }) => id === "cats")!;
  const names = (photos: readonly { caption: string; note?: string }[]) =>
    photos.map(({ caption, note }) => [caption, note]);
  assert.equal(getCover(cats)?.caption, "Tasha, Thor and Loki");
  assert.deepEqual(names(cats.memorial!.photos), [
    ["Trixie", "In loving memory · August 2025"],
    ["Jackie", "In loving memory · October 2025"],
  ]);
  for (const { title, photos } of cats.groups!) {
    assert.ok(photos.length > 0 && photos.every(({ caption }) => caption === title), title);
  }
  const living = cats.photos.filter(({ caption }) => /trixie|jackie/i.test(caption));
  assert.equal(living.length, 0);
});

test("only pictures with smaller copies offer them, and never as wider than they are", () => {
  const image = { src: "/images/hobbies/cats/thor.webp", alt: "", width: 600, height: 400 };
  assert.deepEqual(getSources(image), {
    src: "/images/hobbies/cats/thor-800.webp",
    srcSet: "/images/hobbies/cats/thor-240.webp 240w, /images/hobbies/cats/thor-800.webp 600w",
  });
  assert.deepEqual(getSources({ ...image, src: "/images/a.webp" }), { src: "/images/a.webp" });
});

test("a photograph appears only once it is imported", () => {
  for (const id of Object.keys(photoDetails)) {
    assert.equal(Boolean(findPhoto(id)), Boolean(photoManifest[id]), id);
  }
  assert.equal(photosFrom("").length, Object.keys(photoManifest).length);
  assert.equal(findPhoto("cats/nobody"), undefined);
});

test("numbered photographs need no line of their own, and follow their family", () => {
  const { caption, alt } = photoDetails["cats/thor-01"]!;
  assert.deepEqual(findDetails("cats/thor-04"), {
    caption,
    note: undefined,
    alt: `${alt}, photograph 4`,
  });
  assert.ok(findDetails("leadership/hackher413-2019-04") && findDetails("handmade/floral-02"));
  assert.equal(findDetails("cats/thor-02"), photoDetails["cats/thor-02"]);
  // A year is not a number, one-photo places take one photo, and other names stay unknown.
  for (const id of ["leadership/judging-2031", "about/headshot-02", "cats/nobody-02", "cats/x"]) {
    assert.equal(findDetails(id), undefined, id);
  }
  const order = inOrder(["cats/thor-04", "cats/thor-03", "cats/thor-01"]);
  const last = order.indexOf("cats/thor-02");
  assert.deepEqual(order.slice(last, last + 3), ["cats/thor-02", "cats/thor-03", "cats/thor-04"]);
});

test("every imported photograph has a recognized name", () => {
  // A photo taken off the list is still in public/ until its copies are deleted.
  for (const id of Object.keys(photoManifest)) assert.ok(findDetails(id), id);
});

test("every photo exists in three sizes, with the dimensions and description it claims", async () => {
  const images = [
    ...hobbies.flatMap(({ cover, photos }) => (cover ? [cover, ...photos] : photos)),
    ...photosFrom(""),
  ].map(({ image }) => image);
  for (const { src, width, height, alt } of images) {
    assert.ok(alt.length > 10, `${src} needs a description`);
    const file = `public${src}`;
    const actual = await sharp(file).metadata();
    assert.deepEqual([actual.width, actual.height], [width, height], src);
    assert.equal(actual.exif, undefined, `${src} still has camera data`);
    for (const small of [SMALL_WIDTH, THUMBNAIL_WIDTH]) {
      assert.ok(existsSync(resized(file, small)), resized(file, small));
    }
  }
});
