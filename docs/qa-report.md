# QA report

**Private note: do not commit.** It names files that are a privacy concern on the current website.

| | |
| --- | --- |
| Date | December 29, 2026 |
| Branch | `feature/react-migration`, with uncommitted work on top of `b18eecc` |
| Covers | Milestones 01 to 06D.1, then 06C.2, 06C.3 and the photo import. The 5-minute endurance check is from 06D.1 |
| Computer | One Intel Mac, macOS 15.8.5, Node 22.20 |
| Tested | The production export, `out/`, from a local web server that behaves like GitHub Pages |

**Production readiness: the code is ready, the content is not.** No blocking defect is known in the code. The
résumé, photographs and decisions in [launch-checklist.md](launch-checklist.md) need Angela first.

PASS means it was actually run and passed. PARTIAL means part of it was. NOT TESTED means nobody has done it.

## Build

| Check | Status |
| --- | --- |
| Clean install from the lockfile, 0 known vulnerabilities | PASS |
| ESLint, no warnings allowed | PASS |
| TypeScript, strict | PASS |
| Automated tests, 80 | PASS |
| Static export | PASS |
| Every file the pages refer to exists; metadata, sitemap, robots, icons, 404 (36 checks) | PASS, in 06D.1 |
| The build on GitHub's Linux computers | NOT TESTED until the first run |

## Behavior

| Area | Chrome | Firefox | WebKit (Safari's engine) |
| --- | --- | --- | --- |
| Navigation, journey, mixer, gallery, lightbox, links, old addresses | PASS 65/65 | PASS 65/65 | PASS 65/65 |
| Layout: 320 to 1920 px, phone sideways, 200% zoom, 200% text | PASS 14/14 | PASS 14/14 | PASS 14/14 |
| Header, clock, leadership and résumé links (06C.2) | PASS 28/28 | PASS 28/28 | PASS 28/28 |
| Math topics, employment, uninterrupted playback (06C.3) | PASS 24/24 | PASS 24/24 | PASS 24/24 |
| Galleries, with sample photos | PASS 14/14 | PASS 14/14 | PASS 14/14 |

More detailed suites, in Chrome:

| Suite | Status |
| --- | --- |
| Regression of milestones 01 to 03 | PASS 161/161 |
| Gallery with sample photos: desktop, phone, wide | PASS 73/74. The other expects no large photo on arrival, but the new headshot is one |
| Mixer controls and layout | PASS 77/77 |
| Scratching: gestures, position and pitch, keyboard, interruptions | PASS 81/81 |
| Flower: speed, one loop, off screen, reduced motion | PASS 33/33. Drawing speed on desktop missed its 30 fps minimum once (20), then passed (35) |
| Audio: start, sync, pads, mute, interruption, long drift | PASS 39/39 |
| Endurance: 5 minutes of continuous use | PASS 7/7: memory 4.3 to 4.4 MB, decks in sync |

## Accessibility and speed

| Check | Status |
| --- | --- |
| axe-core, phone and desktop, everything open, and the lightbox | PASS, nothing found. The wordmark is rose now |
| Keyboard, focus, reduced motion | PASS |
| Lighthouse | PASS: phone 95 to 100, desktop 100; accessibility, best practices and SEO 100. See [performance.md](performance.md) |
| A real screen reader | NOT TESTED |

## Found and fixed

| Severity | Problem | Found in |
| --- | --- | --- |
| HIGH | In Safari, both records were drawn as ovals | 06D.1 |
| HIGH | Old addresses such as `/about.html` would have stopped working | 06A |
| MEDIUM | In Firefox, a playing record skipped ahead when grabbed | 06B |
| MEDIUM | On phones with 200% text, the page was too wide and pushed the menu button off the screen | 06B |
| MEDIUM | Volume knobs could not be changed by tapping only | 06B |
| MEDIUM | No way to stop the flower's movement | 06B |
| MEDIUM | The 404 page was unbranded, then had no main heading | 06A, 06B |
| MEDIUM | The mixer was listed as "In development" without a picture | 06C |
| LOW | In the vinyl demonstration, quick drags lost part of the turn in Safari's engine | 06C.3 |
| LOW | Event photos made phones scroll slightly sideways; their captions could be cut off with 200% text | 06C.2 |
| LOW | The lightbox's photos could not be reached by keyboard as a scrolling area | 06C |

Checks were also updated for changes Angela asked for: the rose wordmark, no dividers, and the math as tabs.
Three earlier checks were changed because they were wrong, not to hide a fault: the scratch-pitch check judged by its first
and last sample only, and two flower checks expected a drawing on every frame, although the idle flower now
deliberately draws every second one.

## Open

| Severity | Problem |
| --- | --- |
| BLOCKER, content | The public résumé is outdated and shows a phone number |
| HIGH, live website | 10 photos contain the place where they were taken: `images/artist/` drawing-2, painting-6, -7, -8; `images/mixology/` cosmopolitan, hurricane, mangonada-margarita, old-fashioned, strawberry-mojito, tequila-sunrise. The new site serves cleaned copies |
| MEDIUM | The hero photo can take about 3 seconds on a slow phone |
| MEDIUM | The project is on a Desktop synced by iCloud, which duplicates files in generated folders |
| LOW | Text at 200% on a 320 px phone: some pads extend past the edge, and the flower is tiny |
| LOW | 50 MB of unused photo copies are published |
| LOW | `.DS_Store` files are tracked in Git |

## Needs a person

| Check | Status |
| --- | --- |
| Listening to the mixer | NOT TESTED. Signals were measured, never heard |
| A real iPhone and Android phone | NOT TESTED |
| The Safari app | PARTIAL: its engine was tested, not the app |
| VoiceOver or another screen reader | NOT TESTED |
| Comparison with the mockups | NOT TESTED: they never arrived |
| The Pace Press link | NOT TESTED: it blocks automated visits |
| Sharing previews | NOT TESTED until the site is live |
