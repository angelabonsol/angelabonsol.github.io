# Importing photographs

Put your original photos in `photo-imports/`, run one command, and they appear on the website.

`photo-imports/` exists only on your computer. Git ignores it, so your originals and the locations inside
them are never uploaded.

## Steps

1. Copy each photo into its folder, using a name from the tables below. The ending can be `.jpg`, `.jpeg`,
   `.png`, `.webp`, `.heic`, `.avif` or `.tif`. iPhone HEIC photos are converted for you, on a Mac. Capitals and spaces do not matter: `Thor 02.JPG` works.
2. Run:

   ```sh
   npm run photos:import
   ```

3. Read the report. It lists what was imported, any problems, and what is still missing.
4. Open `src/content/photos.ts` and check the `caption` and `alt` of each new photo. `alt` says what the
   photo shows, for people who cannot see it. Lines marked `later: true` were written before their photo
   existed: correct them, then delete that mark.
5. Look at the page with `npm run dev`, then run `npm test`.

You can run the command as often as you like. Photos that have not changed are skipped.

**What it does:** turns each photo upright, makes three smaller WebP copies in `public/images/hobbies/`,
keeps transparency, and leaves out all camera data, including location. It never changes your original.

**A photo that is missing is hidden.** There are no empty frames on the website. Photos planned for later are
in [future-enhancements.md](future-enhancements.md), and the report only counts them.

## Recognized names

### `about/`

| Filename | Where it appears | Best shape |
| --- | --- | --- |
| `headshot.jpg` | Top of the page. Imported | 4:5, 1200 x 1500 or more, with room around the head |
| `new-york.jpg` | About me. Imported, showing only the part around you | 4:5, 1200 x 1500 or more |
| `signature.png` | Under the biography, instead of the script font | Wide, transparent background |

Do not use the signature you sign documents with. Anyone can copy it from a website.

### `floramorie/`

| Filename | Where it appears | Best shape |
| --- | --- | --- |
| `floramorie-website.png` | Top of the Floramorie section, in a browser frame that links to the site. Imported | 1600 x 900 or more |

### `leadership/`

| Filename | Where it appears, under Women in Tech |
| --- | --- |
| `pace-wit-eboard-01.jpg`, `-02` | Pace Women in Tech |
| `pace-wit-president-01.jpg` | Pace Women in Tech |
| `pace-wit-event-01.jpg`, `-02` | Pace Women in Tech |
| `pace-wit-group-01.jpg` | Pace Women in Tech |
| `judging-2023.jpg`, `judging-2023-02.jpg` | Sunflower Hack: Judge |
| `sunflower-hack-2021.jpg`, `sunflower-hack-2021-team.jpg` | Sunflower Hack: Event Director |
| `sunflower-hack-2020.jpg`, `sunflower-hack-2020-team.jpg` | Sunflower Hack: Co-Founder |
| `peer-mentor-2018-01.jpg` | Mentorship |
| `peer-mentor-2019-01.jpg`, `-02` | Mentorship |
| `hackher413-2019-01.jpg`, `-02`, `-03` | Hackathons and Conferences: Hack(H)er413 |
| `scientista-2019-01.jpg`, `-02` | Hackathons and Conferences: The Scientista Foundation |
| `women-impact-tech-2024-01.jpg`, `women-impact-tech-2023-01.jpg`, `-02` | Hackathons and Conferences: Women Impact Tech |

Any shape works. Ask the people in the photos first, and look for name badges and screens. Do not write
your mentees' names in captions, descriptions or filenames.

### `cats/`, `handmade/`, `music/`

| Folder | Filenames | Where they appear, in Off the clock |
| --- | --- | --- |
| `cats/` | `tasha-thor-loki.jpg`, the cover | Thor, Loki & Tasha |
| `cats/` | `thor-01.jpg`, `-02`, `loki-01.jpg`, `-02`, `tasha-01.jpg`, `-02` | The same, under each cat's name |
| `cats/` | `trixie-01.jpg`, `jackie-01.jpg` | The same, in "Always in my heart." |
| `handmade/` | `cards.jpg`, `cards-02.jpg`, `cards-03.jpg`, `cricut.jpg`, `floral.jpg`, `stationery.jpg` | Paper & petals, hidden for now |
| `music/` | `singing.jpg`, `singing-02.jpg` | Making music, hidden for now |

The first photo of cats and of crafts is the cover. A wide 4:3 photo works best there.

## Add more photos

Number them: `thor-03.jpg`, `thor-04.jpg`, `hackher413-2019-04.jpg`, `cards-04.jpg`. Put them in the folder and
run the command. They join the same gallery, after the others. This works for every name in `leadership/`,
`cats/`, `handmade/` and `music/`. In `about/` and `floramorie/` each place holds one photo.

A numbered photo borrows the caption and description of the first one. To give it its own, add a line to
`src/content/photos.ts`, which also decides the order:

```ts
"cats/thor-03": { caption: "Thor", alt: "Thor asleep in a cardboard box" },
```

## Adjust or remove a photo

| To | Do this |
| --- | --- |
| Replace it | Put the new file in `photo-imports/` under the same name, and run the command |
| Move the crop | Add `position: "50% 30%"` to its line: across, then down. The large view always shows the whole photo |
| Crop phones and desktops differently | Add `widePosition` too, for screens from 768 pixels |
| Import only part of it | Add `crop: { left: 0.1, top: 0, width: 0.8, height: 1 }`: shares of the upright photo. Then import again |
| Make small print unreadable | Add `maxSize: 1000`, the longest side in pixels. Then import again |
| Show a year or a few words with it | Add `note: "2023"` |
| Remove it | Delete its original, and its line if it has one, run the command, then delete the copies in `public/images/hobbies/` with its name, and run it again |

## If something is reported

| Message | What to do |
| --- | --- |
| Not a supported format | Open it in Preview, then File, Export, JPEG |
| Could not be read | The file is damaged, or its ending does not match its format. Export it again from Photos |
| Names not recognized | Compare the name with the tables above |
| More than one file has this name | Keep `thor.jpg` or `thor.png`, not both |
| Belongs in another folder | Move it to the folder named |
| Small: may look soft | It works, but a larger original would be sharper |

## Parts left out on purpose

| Photo | Why |
| --- | --- |
| `sunflower-hack-2021` | The list beside the call showed participants' names |
| `women-impact-tech-2023-01`, `-02` | Kept small: the badges show names, scannable codes, and an old job title |
| `hackher413-2019-02`, `-03` | Kept small: name badges |
| `tasha-01` | Kept small: the collar tag shows a phone number |
| `floramorie-website` | A sliver of the desktop below the window |
| `new-york` | The outer edges, to bring you closer |

Your originals still have everything.

For paintings, baking and drinks, use `npm run photos`: see [gallery.md](gallery.md).
