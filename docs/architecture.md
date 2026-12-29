# Architecture

Angela Bonsol's portfolio is a Next.js App Router site, exported to static files and
hosted on GitHub Pages at angelabonsol.com. There is no server or database.

## How a page is produced

1. Typed content in `src/content/` is imported by Server Components in `src/app/`.
2. `npm run build` renders every route to HTML in `out/`, and copies `public/` in unchanged.
3. GitHub Pages serves `out/`. The browser hydrates only the Client Components.

## Directories

| Path | Purpose |
| --- | --- |
| `.github/workflows/` | Checks, builds and publishes the website. See [deployment.md](deployment.md) |
| `src/app/` | Routes, root layout, 404 page, metadata and global CSS |
| `src/components/layout/` | Navigation and footer |
| `src/components/sections/` | Homepage sections |
| `src/components/ui/` | Small reusable pieces |
| `src/components/mixer/` | DJ console |
| `src/components/gallery/` | Photo gallery and lightbox |
| `src/content/` | Portfolio facts, with no markup |
| `src/types/` | Types for that content |
| `src/hooks/`, `src/lib/` | Shared React hooks and plain functions |
| `src/styles/tokens.css` | Colors, type, spacing and motion values |
| `public/` | Files served as-is, plus `CNAME` and `.nojekyll` |

### Header and hero components

| Component | Runs in the browser | Role |
| --- | --- | --- |
| `layout/Header` | No | Wordmark, skip link and sticky positioning |
| `layout/Navigation` | Yes | Tracks the active section; renders both menus |
| `layout/MobileMenu` | Yes | Open state, Escape and outside clicks |
| `layout/NavLinks` | Yes, through its parents | The link list both menus share |
| `sections/Hero` | No | Hero content and layout |
| `ui/Button`, `ui/Container`, `ui/SectionHeading`, `ui/Arrow` | No | Shared pieces |

`src/content/sections.ts` defines the sections, their page order and their navigation order.
There is one breakpoint, 768px: base styles are mobile, and `min-width: 768px` adds desktop.

### Journey, About and Education

| Component | Runs in the browser | Role |
| --- | --- | --- |
| `sections/Journey/` | No | The three categories and their panels |
| `sections/About`, `sections/Education` | No | Those sections |
| `ui/AccordionItem` | Yes | Open state only; its content is rendered at build time |
| `ui/Section` | No | Anchor, heading and spacing for a section |
| `ui/MediaFrame` | No | An image. Without one, a labeled placeholder in development and nothing on the website |
| `ui/ResponsiveImage` | No | An image in the smallest size that looks sharp |
| `gallery/PhotoStrip` | Yes | Event photos of any shape, opening the lightbox |
| `layout/LocalTime` | Yes | The New York time in the masthead |
| `ui/ExperienceItem`, `ui/ProjectShowcase`, `ui/Timeline` | No | Data-driven lists |
| `ui/PressList`, `ui/TechList` | No | Data-driven lists |

### DJ console

The full explanation is in [dj-console.md](dj-console.md).

| Part | Role |
| --- | --- |
| `types/mixer.ts` | The console's state types |
| `lib/mixer/constants.ts` | Tempo, deck names, starting values and tuning numbers |
| `lib/mixer/math.ts` | Knob angle and clamping |
| `lib/mixer/vinylPhysics.ts` | Angles, angular velocity and playback distance |
| `lib/mixer/keyboardShortcuts.ts` | Which key does what, and when to leave a key alone |
| `lib/visualization/` | The flower. See [visualizer.md](visualizer.md) |
| `lib/audio/` | The audio engine, which owns the console's state. See [audio.md](audio.md) |
| `hooks/useMixerControls` | Subscribes React to the engine and prepares sounds in advance |
| `public/worklets/scratch-processor.js` | Plays a loop at the speed of a hand, on the audio thread |
| `hooks/useVinylRotation`, `hooks/useVinylScratch` | Turn a record by itself, or by hand, without re-rendering React |
| `hooks/useMixerKeyboard` | Listens for shortcuts while they are switched on |
| `hooks/useDoubleTap`, `hooks/useRecentChange` | Reset by double tap; show a value while it changes |
| `mixer/DJConsole`, `mixer/Deck` | Connect state to controls and place them on the grid |
| `mixer/VinylRecord`, `RotaryKnob`, `PerformancePad`, `PlayButton`, `Crossfader` | Controls |
| `mixer/KeyboardControls` | The shortcut switch and list, and buttons that replace dragging |
| `mixer/SoundToggle`, `mixer/MotionToggle` | Silence the mix; stop the flower and records |
| `hooks/useReducedMotion` | Whether to stop motion: the device setting or the Motion switch |
| `lib/whenIdle` | Runs work after the page has loaded |
| `mixer/AudioProblem` | The message and retry button when audio stops or cannot start |
| `mixer/MixerDisplay`, `mixer/FlowerVisualizer` | The screen, and the canvas on it |
| `hooks/useFlowerVisualizer` | The one animation loop, which reads the engine without re-rendering React |
| `mixer/MathTopics`, `mixer/MathTabs` | "The math behind the mix": its text, and the tabs that show one topic at a time |
| `ui/Disclosure` | An expandable panel, for the keyboard controls |
| `mixer/RoseCurveDemo`, `PitchDemo`, `CrossfadeDemo`, `BeatDemo`, `VinylPhysicsDemo` | Interactive figures, separate from the mixer |

Controls take a value and a callback and know nothing about audio. A user action calls the
engine; the engine changes its state; React draws that state.

### Off the Clock, contact and footer

| Component | Runs in the browser | Role |
| --- | --- | --- |
| `sections/OffTheClock` | No | Passes the published categories to the gallery |
| `gallery/` | Yes | See [gallery.md](gallery.md) |
| `sections/Contact`, `layout/Footer` | No | Those sections |
| `mixer/FloralVinyl` | Yes | A decorative record that turns while a deck plays and leads to the mixer |
| `mixer/VinylDisc` | Yes | The vinyl material, shared with both decks |
| `mixer/BlossomLabel` | Yes | The cherry blossom drawing on its label |
| `ui/JumpLink` | Yes | An anchor link that also moves keyboard focus |
| `ui/CurrentYear` | Yes | Corrects the year if the page was built in an earlier one |

### Editing content

Step-by-step examples are in [content-management.md](content-management.md).

| To change | Edit |
| --- | --- |
| Jobs | `src/content/experience.ts` |
| Projects | `src/content/projects.ts` |
| Floramorie | `src/content/floramorie.ts` |
| Leadership, events and press | `src/content/leadership.ts` |
| Imported photos: captions and descriptions | `src/content/photos.ts` |
| Category names and subtitles | `src/content/journey.ts` |
| About text and photo | `src/content/about.ts` |
| Degrees | `src/content/education.ts` |
| Hobbies and their photos | `src/content/hobbies.ts` |
| Contact text, email and links | `src/content/contact.ts` |
| Console introduction and math text | `src/content/music.ts` |
| Title, description, sharing and search data | See [seo.md](seo.md) |

Component styles live beside each component in a `.module.css` file and use the tokens.

## Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the exact locked dependencies |
| `npm run dev` | Development server at http://localhost:3000 |
| `npm run typecheck` | Generate route types, then check TypeScript |
| `npm run lint` | ESLint; warnings fail |
| `npm test` | Tests for the audio, mixer and gallery |
| `npm run photos` | Prepare gallery photos. See [gallery.md](gallery.md) |
| `npm run photos:import` | Import the photos in `photo-imports/`. See [photo-import-guide.md](photo-import-guide.md) |
| `npm run build` | Production export into `out/` |
| `npx serve out` | Preview the export (`next start` does not support static export) |

## Legacy files

The `.html` pages, `style.css`, `images/`, `documents/` and `CNAME` at the repository root
are the current production site. They stay until the new site is live and verified.
`public/` holds the copies used by Next.js.
