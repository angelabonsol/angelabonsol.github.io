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
| `src/app/` | Routes, root layout, metadata and global CSS |
| `src/components/layout/` | Navigation and footer |
| `src/components/sections/` | Homepage sections |
| `src/components/ui/` | Small reusable pieces |
| `src/components/mixer/` | DJ console |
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
| `ui/MediaFrame` | No | An image, or a labeled placeholder of the same shape |
| `ui/ExperienceItem`, `ui/ProjectShowcase`, `ui/Timeline` | No | Data-driven lists |
| `ui/PhotoGallery`, `ui/PressList`, `ui/TechList` | No | Data-driven lists |

### DJ console

| Part | Role |
| --- | --- |
| `types/mixer.ts` | The console's state types |
| `lib/mixer/constants.ts` | Tempo, deck names, starting values and tuning numbers |
| `lib/mixer/math.ts` | Knob angle and clamping |
| `lib/visualization/` | The flower. See [visualizer.md](visualizer.md) |
| `lib/audio/` | The audio engine, which owns the console's state. See [audio.md](audio.md) |
| `hooks/useMixerControls` | Subscribes React to the engine and prepares sounds in advance |
| `hooks/usePlatterSpin` | Turns a record without re-rendering React |
| `mixer/DJConsole`, `mixer/Deck` | Connect state to controls and place them on the grid |
| `mixer/VinylRecord`, `RotaryKnob`, `PerformancePad`, `PlayButton`, `Crossfader` | Controls |
| `mixer/AudioProblem` | The message and retry button when audio stops or cannot start |
| `mixer/MixerDisplay`, `mixer/FlowerVisualizer` | The screen, and the canvas on it |
| `hooks/useFlowerVisualizer` | The one animation loop, which reads the engine without re-rendering React |
| `mixer/MathExplanation`, `mixer/MathTopics` | "The math behind the mix": the disclosure, and its four topics |
| `mixer/RoseCurveDemo`, `mixer/CrossfadeDemo` | Interactive figures, separate from the mixer |

Controls take a value and a callback and know nothing about audio. A user action calls the
engine; the engine changes its state; React draws that state.

### Editing content

| To change | Edit |
| --- | --- |
| Jobs | `src/content/experience.ts` |
| Projects | `src/content/projects.ts` |
| Floramorie | `src/content/floramorie.ts` |
| Leadership, event photos and press | `src/content/leadership.ts` |
| Category names and subtitles | `src/content/journey.ts` |
| About text and photo | `src/content/about.ts` |
| Degrees | `src/content/education.ts` |
| Console introduction and math text | `src/content/music.ts` |

Component styles live beside each component in a `.module.css` file and use the tokens.

## Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the exact locked dependencies |
| `npm run dev` | Development server at http://localhost:3000 |
| `npm run typecheck` | Generate route types, then check TypeScript |
| `npm run lint` | ESLint; warnings fail |
| `npm test` | Tests for the audio and mixer math |
| `npm run build` | Production export into `out/` |
| `npx serve out` | Preview the export (`next start` does not support static export) |

## Legacy files

The `.html` pages, `style.css`, `images/`, `documents/` and `CNAME` at the repository root
are the current production site. They stay until the new site is live and verified.
`public/` holds the copies used by Next.js.
