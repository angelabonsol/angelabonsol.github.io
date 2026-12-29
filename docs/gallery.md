# The gallery

The Off the Clock section shows the categories in `src/content/hobbies.ts`. Adding a photograph or
a category never means changing a component.

Cats, crafts and singing are imported in one step: see [photo-import-guide.md](photo-import-guide.md). This
page covers the rest.

## Add a photograph

1. Run this with the category's folder name and one or more photos:

   ```
   npm run photos -- art ~/Desktop/tulips.jpg ~/Desktop/pier.jpg
   ```

   It writes three WebP sizes to `public/images/hobbies/art/` and leaves out the camera's hidden
   data, including location. Your original is only read, never changed. The file's name becomes
   part of the web address.
2. It prints one line per photo. Paste each into that category's `photos` in
   `src/content/hobbies.ts`.
3. Replace "Caption" with the text shown in the lightbox, and "Description" with what the photo
   shows, for people who cannot see it.
4. Run `npm test`. It checks that every file exists, matches its size and has a description.

iPhone photos in HEIC format are converted for you, on a Mac.

## Adjust a photograph

| To change | Do this |
| --- | --- |
| What a category shows in the gallery | Put that photo first, or set `cover` |
| How a photo is cropped | Add a sixth value to `photo(…)`, such as `"50% 30%"`: across, then down |
| The order of categories | Change `order`. The first three show first on desktop |
| Whether a category appears | Set `published`. A category without photos never appears |

Photos are cropped only in the gallery. The lightbox always shows the whole picture.

## Add a category

Copy an existing entry, then give it a new `id`, `title`, `description` and `order`. The layout,
counter and thumbnails adapt. A `link` is optional.

## How it works

| Part | Role |
| --- | --- |
| `lib/gallery` | Order, covers, file names and scroll measurements, with tests |
| `hooks/useSnapTrack` | Follows and moves a list that scrolls natively |
| `gallery/HobbyGallery` | The gallery: three photos at a time on desktop, one on phones |
| `gallery/PhotoStrip` | Photos of one role or event: equal rows on desktop, one swiping row on phones |
| `gallery/AlbumDialog` | A category with `groups`, such as one per cat, and its `memorial`. Photos open the lightbox on top |
| `gallery/PhotoLightbox` | A native `<dialog>` holding one set of photos |
| `gallery/DialogHeader`, `GallerySlide`, `GalleryImage`, `GalleryThumbnails`, `GalleryControls` | Shared pieces |

Nothing in the gallery loads until it is near the screen. Large files load only in the lightbox,
for the current photo and its neighbors.
