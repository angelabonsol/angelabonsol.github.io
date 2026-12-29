# Roadmap

- [x] 01 Repository migration and foundation (portfolio.css still to be supplied)
- [x] 02 Design system, navigation and hero (built from the written spec; mockup comparison pending)
- [x] 03 My Journey, About Me and Education (photos and mockup comparison pending)
- [x] 04 Interactive DJ console and mathematics
  - [x] 04A Interface, controls and flower (mockup comparison pending)
  - [x] 04B Audio engine (listening check pending)
  - [x] 04C Flower that responds to the music (mockup comparison pending)
  - [x] 04D Vinyl scratching, keyboard controls and polish (listening and real phone checks pending)
- [x] 05 Off the Clock, contact and footer (cat, handmade and singing photos, and mockup comparison, pending)
- [ ] 06 Accessibility, testing and deployment
  - [x] 06A Technical audit. See [qa-report.md](qa-report.md)
  - [x] 06B Search, accessibility, performance and sharing. See [seo.md](seo.md),
    [accessibility.md](accessibility.md) and [performance.md](performance.md)
  - [x] 06C Content, photography and recruiter review. See [content-review.md](content-review.md),
    [recruiter-review.md](recruiter-review.md) and [launch-checklist.md](launch-checklist.md). Answers pending
  - [x] 06C.2 Masthead, hero text, leadership and photo import
  - [x] 06C.3 Confirmed facts, and the math section as tabs
  - [x] 06C.4 Photographs, leadership updates and the cats' album. Visual review pending
  - [x] 06D.1 Deployment prepared, not activated
  - [ ] Launch

## Legacy URLs

Each works with and without `.html`. GitHub Pages cannot send HTTP redirects, so
`public/about.html` and the others are small pages that forward the visitor at once.

| Legacy URL | Leads to |
| --- | --- |
| `/`, `/index.html` | New homepage |
| `/about` | About me |
| `/projects` | My Journey |
| `/hobbies` | Off the clock |
| `/contact` | Let's connect |
| `/resume` | The résumé PDF |
| `/images/*`, `/documents/*` | Unchanged |
| `/style.css` | Retired: only the old pages used it |

## Launch

The steps are in [deployment.md](deployment.md), and how to undo them in [rollback.md](rollback.md).

## Assets needed

See [content-checklist.md](content-checklist.md), and [future-enhancements.md](future-enhancements.md) for what can wait.

## Original hobby photos

`public/images/artist`, `baker` and `mixology` are copies of the legacy originals, about 50 MB. The new site does not use them, but they keep the old `/images/*` addresses
working. Decide before launch whether to remove these copies.
