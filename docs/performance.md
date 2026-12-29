# Performance

Measured December 29, 2026, on one Mac, serving the production export locally with compression and
the same 10-minute caching as GitHub Pages. "Before" is the end of milestone 05 plus the 06A fixes.

**These are lab results.** Real visitors' numbers (Core Web Vitals) exist only after launch, and appear
in Search Console once enough people have visited.

## Lighthouse 13, median of 3 runs each

Old and new builds took turns, so both had the same conditions.

| | Target | Phone, before | Phone, after | Desktop, before | Desktop, after |
| --- | --- | --- | --- | --- | --- |
| Performance | 90+ | 100 | 99 | 100 | 100 |
| Accessibility | 95+ | 97 | 97 | 97 | 97 |
| Best practices | 95+ | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 | 100 |
| Largest contentful paint (LCP) | 2.5 s | 1.07 s | 1.07 s | 0.30 s | 0.29 s |
| First contentful paint (FCP) | | 1.07 s | 1.07 s | 0.30 s | 0.29 s |
| Layout shift (CLS) | 0.1 | 0 | 0 | 0 | 0 |
| Total blocking time (TBT) | | 73 ms | 109 ms | 65 ms | 0 ms |
| First visit, transferred | | 423 KB | 413 KB | 423 KB | 419 KB |
| JavaScript, transferred | | 170 KB | 170 KB | 170 KB | 175 KB |

The scores were already near the maximum, and the differences are smaller than the variation between
runs. TBT ranged from 56 to 401 ms before and 56 to 153 ms after. The desktop JavaScript includes the
synthesizer, because on a tall window the mixer is already near the screen.

Accessibility was 97 because of the pink wordmark, which has since become rose.

**After 06C.3,** the new and earlier builds were measured on a phone profile in turns, three times each. Both had
a median score of 100, with 418 KB against 423 KB transferred. The math section adds no measurable delay.

## A stricter LCP check

Lighthouse usually timed the small wordmark, which paints first, and not the hero photo. In 1 of 12 phone
runs it timed the photo and gave 2.57 s. So the photo was also timed directly, with the network slowed to slow 4G for real. Median of 7 loads.

| | Before | After |
| --- | --- | --- |
| Photo visible, 4x slower processor | 3.47 s | 2.97 s |
| Photo visible, processor not slowed | 2.20 s | 2.03 s |

**The photo is therefore borderline on a slow phone.** The Mac was also running at about half speed
because its battery was nearly empty, so the 4x figures are pessimistic. The rest of the wait is the
browser laying out a long page.

If real visitors see more than 2.5 s, the next step is `content-visibility: auto` on the sections below
the mixer. It saved another 0.6 to 0.8 s in a small trial, but it guesses section heights, so links such as
`/#contact` could land in the wrong place. It was not worth that risk without evidence.

## What changed

| Change | Effect |
| --- | --- |
| The photo is decoded together with the text (`decoding="sync"`) | No separate later paint |
| The italic font is not preloaded; nothing on the first screen uses it | 39 KB less competing with the photo |
| The synthesizer is a separate download, after the page loads | 5 KB less at first |
| The lightbox is a separate download | 1 KB less at first |
| Sounds are rendered only when the browser is idle after loading | They no longer compete with the first paint |
| Before any sound plays, the flower draws every second frame | Half the drawing while it only breathes |

## JavaScript

546 KB, or 167 KB compressed, on the first visit. React and Next.js are most of it, and Lighthouse's
"28 KB unused" is inside them. Another 113 KB file is only for browsers too old for modules.

There are no third-party scripts, analytics or runtime libraries besides React and Next.js.

## DJ console

| Goal | How |
| --- | --- |
| Nothing plays or starts early | The `AudioContext` is created by the first press |
| No drawing when unseen | The loop stops off screen and in a hidden tab |
| Never two loops | One function starts and stops it |
| Less work on slow devices | Detail steps down from 20 layers to 16, then 12 |
| No garbage from audio data | The analyser reuses its typed arrays |
| Few React updates | Records and flower move without re-rendering |
| Playback continues off screen | Only drawing stops |

## Known and accepted

- The export is 76 MB, and about 50 MB of that is unused copies of old photos. Visitors never download
  them. See [roadmap.md](roadmap.md).
- GitHub Pages sets the 10-minute cache and it cannot be changed.
- The hero photo is only 554 pixels wide. A larger original would look sharper but add some weight.

## Measure again

```sh
npm run build
npx serve out                                     # in one terminal
npx lighthouse http://localhost:3000 --view       # phone
npx lighthouse http://localhost:3000 --preset=desktop --view
```

Use a charged, plugged-in computer with other programs closed, and compare medians of at least three
runs.
