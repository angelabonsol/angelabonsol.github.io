# Future enhancements

Postponed on purpose. None of this blocks the launch, and nothing on the website shows that it is missing.

## Photographs for later

The names are ready in `src/content/photos.ts`, marked `later: true`. To add one: put it in
`photo-imports/`, run `npm run photos:import`, correct its `alt`, and delete `later: true`.

| Photos | Folder | Filenames | Also needed |
| --- | --- | --- | --- |
| Handmade crafts | `handmade/` | `cards`, `cards-02`, `cards-03`, `cricut`, `floral`, `stationery` | Set `published: true` for `handmade` in `src/content/hobbies.ts` |
| Singing and music | `music/` | `singing`, `singing-02` | Set `published: true` for `music` in the same file |
| Judging Sunflower Hack, April 2023 | `leadership/` | `judging-2023`, `judging-2023-02` | Nothing: they appear under Judge |
| More of Pace Women in Tech | `leadership/` | `pace-wit-president-01`, `pace-wit-event-01`, `-02`, `pace-wit-group-01` | Nothing |
| More events | `leadership/` | `sunflower-hack-2020-team`, `hackher413-2019-01` | Nothing |
| Handwritten signature | `about/` | `signature` | Nothing: it replaces the script font |

Hiding crafts and music does not affect the DJ console or its project entry. An experience without a
photograph, such as judging, stays on the page.

When a category returns, set its `order`, lowest first.

## Other ideas

These are in [launch-checklist.md](launch-checklist.md), under *After launch*, and in
[roadmap.md](roadmap.md).
