# Decisions

## 1. Static export

GitHub Pages only serves files, so `output: "export"` renders everything at build time.
The cost is losing features that need a server: server actions, `next.config` redirects
and on-demand image optimization. The portfolio needs none of these.

## 2. Server Components by default

Components run at build time and send no component JavaScript unless marked `"use client"`.
Use that directive only for browser APIs, state or events, and as low in the tree as
possible. The DJ console will need it; the Education section will not.

## 3. Content separate from presentation

Facts live in typed files under `src/content/`. A missing or misspelled field fails the
build, and wording can change without touching layout code.

## 4. CSS Modules and custom properties

Modules scope class names to a component. Tokens hold shared values. Neither needs an extra
dependency or runtime JavaScript.

Contrast ratios (WCAG AA needs 4.5 for normal text):

| Pair | Ratio | Use |
| --- | --- | --- |
| Rose on white | 6.24 | Text and accents |
| Rose on blush | 5.04 | Text and accents |
| Ink on blush | 15.04 | Text |
| Gold on white | 2.90 | Decoration only |

## 5. Fonts

`next/font` downloads Playfair Display and DM Sans at build time and serves them from this
site, so visitors make no requests to Google. Technical labels use the system monospace stack.

## 6. Dependency versions

TypeScript 6.0 and ESLint 9 are used instead of the newer 7.x and 10.x because
`typescript-eslint` requires TypeScript below 6.1, and several plugins inside
`eslint-config-next` do not yet support ESLint 10. ESLint 9 is no longer supported upstream,
but it is a development tool and never ships to visitors. Upgrade when `eslint-config-next`
allows it.

## 7. Asset paths and photo metadata

`public/images/` and `public/documents/` keep the legacy URLs. Private camera data
is blanked in the `public/` copies. Image data is unchanged.

## 8. Features not carried over

- The contact form (`submit.form` and 100forms.com scripts), Iconify and the Font Awesome CDN.
- The phone number, Facebook and Instagram links, unless Angela approves them.

## 9. Sticky navigation, scrolling masthead

The whole header is `position: sticky` with a negative `top` equal to the masthead's height.
It scrolls until the masthead is out of view, then the navigation bar sticks. This needs no
scroll listener. The heights are tokens because `scroll-padding-top` depends on them too.

## 10. Active section

`useActiveSection` reads the scroll position through `useSyncExternalStore`. React re-renders
only when the active section changes. At the bottom of the page the last section is always
active, even if it is too short to reach the top of the screen.

## 11. Mobile menu is a disclosure, not a dialog

The menu is a button with `aria-expanded` and a panel. It covers only part of the page, so
focus is not trapped; the menu closes when focus moves out. The closed panel uses
`visibility: hidden`, which also removes its links from the tab order.

## 12. Heading sized by its column

The hero heading uses `cqi` units (a percentage of its column's width) inside `clamp()`. The
line breaks therefore hold at every width, which viewport units could not guarantee.

## 13. Headshot format

`BonsolHeadshot.webp` is the same photo as `BonsolHeadshot.png` at 52 KB instead of 459 KB.
Static export does not compress images, so it was converted once. The PNG is kept.

## 14. Wordmark color

The wordmark is rose, #B92048, again. For a while it was #FF69B4, which had too little contrast for small
text. That pink remains only in decorative lines.

## 15. Accordion

Each `AccordionItem` is a Client Component that holds one boolean. Its content is passed in as
`children`, so that content stays server-rendered. Native `<details>` would need no JavaScript,
but animating it to its natural height is not supported consistently across browsers.

## 16. Image slots

Content files describe an `ImageSlot`: a placeholder label and an optional image. Adding a photo
is a data change. Without one, development shows the label and the website shows nothing.

## 17. Sources for facts

Angela's brief comes first, then the résumé, the original site, floramorie.com and the itch.io
pages. Two games have no published description, so none is shown. Game previews are the cover
images from their itch.io pages, resized and stored here. They replace the itch.io iframes, so
visitors load nothing from itch.io until they follow a link.

## 18. One console, two layouts

Both layouts use the same elements on one CSS grid. `Deck` uses `display: contents`, so its parts
sit directly on that grid and a container query can move them. Nothing is rendered twice, so
resizing cannot reset or duplicate a control. The query measures the console, not the screen.

## 19. Drawn hardware over native inputs

The knobs and crossfader are real range inputs, made transparent, with drawn hardware beneath.
The browser supplies arrow keys, Home, End and screen reader support.

## 20. Dragging and scrolling on touch screens

Vertical swipes always scroll the page, even when they start on a control. Knobs and the
crossfader therefore respond to sideways movement on touch. A mouse can also drag a knob up and
down. Pads play on press with a mouse and on release with touch, so a scroll cannot set one off.

## 21. Animation outside React

Records turn through the Web Animations API. Its `currentTime` is the record's position, so
scratching can set it and audio can follow it. The flower is one precomputed path that Canvas
draws 18 times per frame, and only while it is on screen. With reduced motion, neither moves.

## 22. Console materials

Metal, vinyl and pads are CSS gradients and shadows, lit from the upper left. There are no
images. This is the one place where the site's no-gradients rule does not apply.

## 23. The audio engine owns the console's state

React subscribes to the engine with `useSyncExternalStore` instead of keeping its own copy. The
buttons and records can then only show what is really playing, and a failed start cannot look
like a successful one. This replaced the `MixerEngine` interface from 04A.

## 24. One engine for the page

The engine is a single module-level object that touches no browser API until it is used. Static
rendering, re-rendering and React Strict Mode therefore cannot create a second `AudioContext`.
When the console leaves the page, the engine goes silent and its context is suspended.

## 25. Loops rendered to memory

Each loop is synthesized once into an `AudioBuffer`, then repeated by the browser at an exact
sample. This costs little while playing, and a file can replace a loop without other changes.
Loops are rendered one bar at a time, because scheduling every note at once was much slower.

## 26. Tests without a test library

`npm test` uses Node's built-in runner, which reads TypeScript directly from Node 22.18. Files
under test import each other with a `.ts` extension, because Node requires it.

## 27. Records moved by hand while changing speed

Changing `playbackRate` on every frame kept restarting the animation, so records stood still and
then jumped to full speed. `useVinylRotation` now sets `currentTime` itself during the ramp.

## 28. Smoothing by time, not by frame

The analyser's own smoothing advances once per read, so a 30 fps phone and a 120 fps laptop would
show different motion. It is switched off, and the visualizer smooths by elapsed seconds.

## 29. Canvas 2D for the flower

Canvas needs no shaders and no library. The first version ran at 17 fps on Intel graphics, so the
glow became one small enlarged copy instead of a wide stroke per curve, which brought it to
nearly 60 with the same look.

## 30. The motion logic has no browser code

`updateFlower` takes numbers and changes numbers. Silence, muting, pausing, reduced motion and
the loudest possible moment are therefore tested in milliseconds, without a browser.

## 31. Scratching never leaves the shared clock

While a record is held, its loop keeps running silently and a second voice plays the hand's
movement. Letting go fades back to the loop, already in time. A scratch therefore cannot move a
deck for good, because the decks share one clock and staying in time matters more.

## 32. Our own scratch voice, on the audio thread

Browsers do not reliably play a source backward, and none allows its position to be steered. The
AudioWorklet follows the hand's position, not its speed, so sound and label always agree. If it
cannot load, the decks still play and records only turn.

## 33. The worklet is plain JavaScript in `public/`

Browsers load it by address, so it has no imports and no build step. The tests load that same
file, so what is tested is what ships.

## 34. Turning a paused record does not start audio

Someone may touch a record just to see whether it moves, and the page promises silence until play
or a pad is pressed. Once audio is running, turning a paused record is heard.

## 35. Our own double-tap detection

Chrome sends no click event when a finger taps a slider, and `dblclick` also counts two quick drags.
`useDoubleTap` compares the time and position of pointer events, the same for mouse and touch.

## 36. Keyboard shortcuts are switched on, not assumed

Single letters clash with screen readers and typing. A switch turns them on for the whole page and
Escape turns them off. Range inputs keep their arrow keys either way.

## 37. The gallery is a native scrolling list

CSS scroll snapping does the swiping, so it feels like the visitor's own device and vertical
scrolling still works. JavaScript only reads the position and moves the list for buttons and keys.
Phone and desktop share one list, and CSS sets how many photos fit.

## 38. Photos resized ahead of time

A static export cannot resize images on request. A script writes three WebP sizes once, and the
browser picks one through `srcset`. The gallery's photos went from about 50 MB to 9 MB, counting all sizes.
`sharp`, which Next.js already installed, is now listed as a development dependency.

## 39. A native dialog for the lightbox

`<dialog>` keeps focus inside, closes on Escape and returns focus to the photo that opened it, all
without a library.

## 40. The floral record reads the mixer and never plays

It subscribes to the audio engine for one fact, whether a deck is playing, so moving a knob does
not re-render it. It creates no audio. It turns once every 12 seconds, because it is decoration.

## 41. A switch that stops motion but not music

The flower never stops by itself, so WCAG 2.2.2 asks for a way to pause it. One switch covers the
flower and all three records. It is separate from Sound, because someone may want music without
movement. Devices that ask for reduced motion need no switch, so they do not see one.

## 42. The synthesizer and lightbox download later

They are split from the first download. The synthesizer arrives when the console is near, because
waiting for the first press would make that press feel slow. The lightbox arrives with the first photo.
The savings are small, since React and Next.js make up most of the JavaScript.

## 43. Search data leaves out employers

Schema.org's `worksFor` means a current employer. Collabera is a past employer and Ally Financial was
its client, so only the page text mentions them, where both can be described correctly.

## 44. One picture for sharing, made once

A static export can generate the picture during each build, but it never changes. A PNG file is
simpler and can be reviewed. See [seo.md](seo.md).

## 45. The masthead clock is empty in the HTML

The page is built long before it is read, so any time in the HTML would be wrong and would not match the
browser's. The browser fills it in, waits for each new minute, and renders one component. The time zone's
own rules handle daylight saving.

## 46. Photographs are listed in one file and appear when imported

`photos.ts` lists the names, captions and descriptions, and is what the import command looks for.
`photoManifest.ts` is written by that command and records which photos exist and their sizes. A photo needs
a recognized name and an imported file to appear, so a missing one cannot leave a broken image. Numbered
photos, such as `thor-04`, need no line of their own.

## 47. The math is in tabs, and every panel stays on the page

The section is always visible, with one of five topics showing. Hidden panels stay mounted, so a demonstration
keeps its setting and nothing in the mixer is touched. The demonstrations are silent drawings that share the
mixer's own functions but not its audio, so there is still one AudioContext. The text is rendered in advance;
only the tabs and demonstrations run in the browser.

## 48. Photos can be imported in part, or kept small

`crop` and `maxSize` in `photos.ts` leave out what should not be published, such as names on badges, and frame
the New York portrait from the full original instead of enlarging a copy. Originals are never changed, and a
changed setting makes the copies again.

## 49. Photos belong to the role or event they show

Each timeline entry has its own small album, so a photo cannot appear under another year. The Pace Women in Tech
photos carry no year, so they belong to the whole subsection.

## 50. The cats open an album page, with the memorial apart

A category with `groups` opens a page of photos by cat, and each photo opens the usual lightbox on top. Trixie
and Jackie have their own section and their own lightbox. The three cats' photos never lead to theirs.
