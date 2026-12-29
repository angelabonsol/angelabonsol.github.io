# Roadmap

- [x] 01 Repository migration and foundation (portfolio.css still to be supplied)
- [x] 02 Design system, navigation and hero (built from the written spec; mockup comparison pending)
- [x] 03 My Journey, About Me and Education (photos and mockup comparison pending)
- [ ] 04 Interactive DJ console and mathematics
  - [x] 04A Interface, controls and flower (mockup comparison pending)
  - [ ] 04B Audio engine
- [ ] 05 Personal gallery and contact
- [ ] 06 Accessibility, testing and deployment

## Legacy URLs

GitHub Pages serves each legacy page with and without `.html`. A Next route at
`src/app/resume/page.tsx` exports `resume.html`, so it covers both forms.

| Legacy URL | Plan |
| --- | --- |
| `/`, `/index.html` | New homepage |
| `/about` | Redirect to the About section |
| `/projects` | Redirect to the Journey section |
| `/hobbies` | Redirect to the Off the Clock section |
| `/resume` | Redirect to the résumé PDF, or keep a page |
| `/contact` | Redirect to the Contact section |
| `/images/*`, `/documents/*` | Unchanged |
| `/style.css` | Retire |

GitHub Pages cannot send custom HTTP redirects, so these will be small static pages that
forward the visitor. Add each one with its target section; all must exist before launch.

## Launch (milestone 06)

Pages currently publishes the root of `master`. Merging alone therefore keeps the legacy site
live, because its files are still at the root.

1. Add a GitHub Actions workflow that installs, checks, builds and uploads `out/`.
2. Merge to `master`.
3. In Settings, Pages, change the source to GitHub Actions and confirm the custom domain.
4. Run the workflow, then verify the domain, HTTPS and every legacy URL.
5. Remove the legacy root files in a later commit.

To roll back, switch the source back to the `master` branch while those files remain.

## Temporary pieces

`SectionPlaceholder` holds the `#contact` anchor. Replace it with the real section, keeping the
`id`, and delete the component.

## Phase 04B: audio

1. Write a Web Audio class that implements `MixerEngine` (`src/types/mixer.ts`).
2. Create it on the first click, because browsers block audio before one, and pass it to
   `useMixerControls`.
3. Start both loops on one shared clock so they stay in time at 96 BPM.
4. Crossfade with equal power: gain A = cos(x × π/2), gain B = sin(x × π/2).
5. Feed an `AnalyserNode` level into the `energy` argument of `flowerLayers`.
6. Decide how the page should behave when a deck plays while Sound is off.
7. Use loops and samples that are original or licensed for a public website.

## Assets needed

- A larger headshot. The current file is 554 x 487 px, which looks soft on high-density screens.
- An updated `BonsolResume.pdf`. The `.docx` is newer.
- A New York photograph for About. It is cropped to 4:5 on desktop and 3:2 on mobile.
- Women in Tech and Sunflower Hack event photos, with permission from the people in them.
- An approved Floramorie website screenshot (16:9).
- A signature, if the script font is to be replaced.

Every placeholder must be filled or removed before launch. To fill one, add the file to
`public/images/` and set `image` on the slot in `src/content/`.

## Before the gallery ships

Resize the photos. The legacy set is about 50 MB, and static export does not optimize images.
