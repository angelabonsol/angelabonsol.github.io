# Content checklist

Everything on the website that needs Angela's attention, updated on December 29, 2026,
after milestone 06C.4.

Drafts and open decisions are in [content-review.md](content-review.md). Photo names and sizes are in
[photo-import-guide.md](photo-import-guide.md). The order of
work is in [launch-checklist.md](launch-checklist.md). How to make each change is in
[content-management.md](content-management.md).

**Priority:** *Now*, *Before launch*, *Soon* or *Optional*. **Status:** ☐ open, ☑ done.

## Facts

| Section | On the website, confirmed by you | Status |
| --- | --- | --- |
| Hero | Contract opportunities only | ☑ |
| Journey | Full-Stack Developer at Collabera, August 2021 – June 2024 | ☑ |
| Journey | Cognixia JUMP Training Program, August – December 2021 | ☑ |
| Journey | Client assignment at Ally Financial, January 2022 – June 2024, 2½ years | ☑ |
| Journey | Cambrian Analytics, and game development mentoring with Unity and C# | ☑ |
| Floramorie | Founder & Software Engineer Lead | ☑ |
| Women in Tech | Four subsections with your dates, and Women Impact Tech 2023 and 2024 | ☑ |
| About me | English, Tagalog, Spanish, without levels | ☑ |
| Education | Alpha Chi left out | ☑ |
| Whole site | No credit for the previous editor | ☑ |
| Mixer | The math section, redesigned and always visible | ☑ |
| Résumé | The new PDF agrees with all of this. Differences: [content-review.md](content-review.md#2-where-the-current-résumé-pdf-differs) | ☐ |

## Documents and privacy

| Section | Now | Needed | Location | Priority | Status |
| --- | --- | --- | --- | --- | --- |
| Current live site | 10 photos contain the GPS location where they were taken | Replace or remove them. See [qa-report.md](qa-report.md) | `images/artist`, `images/mixology` | Now | ☐ |
| Résumé | PDF from March 2026: M.S. "September 2024 – Present", no honors | A PDF of the newer Word file, which has the May 2026 degree, Summa Cum Laude. You decided to keep the present PDF for now | `public/documents/BonsolResume.pdf` | Soon | ☐ |
| Résumé | The PDF shows a phone number | Nothing: you decided to keep it | Same | | ☑ |
| Résumé | The Word file, with the phone number, is public but not linked | Decide whether to remove it, and the picture of the résumé, from the site | `public/documents/BonsolResume.docx`, `public/images/BonsolResume.png` | Before launch | ☐ |
| Contact | Gmail address shown publicly; no phone number | Nothing: you decided to keep it | `src/content/contact.ts` | | ☑ |

## Photographs

All 27 are imported and on the website. Photos for later are in [future-enhancements.md](future-enhancements.md).

| Item | Needed | Priority | Status |
| --- | --- | --- | --- |
| Headshot, New York, Floramorie, 15 leadership photos, 9 of cats | | | ☑ |
| People in the event and mentoring photos | Their permission | Before launch | ☐ |
| `sunflower-hack-2021-team` | It shows the full names of three other organizers. Confirm that they agree | Before launch | ☐ |
| `peer-mentor-2019-02` | The slide in it says Pace Women in Tech, Welcome Meeting. Confirm that it belongs under Mentorship | Before launch | ☐ |
| Captions and descriptions in `src/content/photos.ts` | Written from the photos themselves. Your approval | Before launch | ☐ |

## Projects

| Project | Now | Needed | Priority | Status |
| --- | --- | --- | --- | --- |
| Interactive Audio Mixer | Screenshot, "Live", link to the mixer | | | ☑ |
| Interactive Audio Mixer | Short description | Approval of the case study | After launch | ☐ |
| FallingSnowman, MeowMeowClick | No description | One sentence each | Soon | ☐ |
| All projects | No GitHub links | Repository links, for any that are public | Optional | ☐ |
| Pley, AccuPlanner | On the résumé only | Decide whether to add them | Soon | ☐ |

Projects are in `src/content/projects.ts` and Floramorie is in `src/content/floramorie.ts`.

## Text to approve

| Section | What | File | Priority | Status |
| --- | --- | --- | --- | --- |
| Hero | Introduction | `src/content/portfolio.ts` | | ☑ |
| Hero, Contact | Availability and contact text | `src/content/portfolio.ts`, `contact.ts` | | ☑ |
| Journey | Collabera description: draft in the review | `src/content/experience.ts` | Before launch | ☐ |
| About me | Three biographies to choose from | `src/content/about.ts` | Before launch | ☐ |
| Off the Clock | 30 captions and descriptions, based on the old file names and what the photos show | `src/content/hobbies.ts` | Before launch | ☐ |
| Off the Clock | Artwork of known characters: the Mickey snowman and the Hunger Games | Same | Before launch | ☐ |
| Off the Clock | A name painted on the mountain sunset; "Angela's 21st" on the cupcakes | Same | Before launch | ☐ |
| Mixer | The math explanations, including the new "In the code" notes | `src/content/music.ts` | Soon | ☐ |

## Other

| Section | Now | Needed | Priority | Status |
| --- | --- | --- | --- | --- |
| Whole site | Built from the written specification | Desktop and mobile mockups in `docs/mockups/`, to compare | Before launch | ☐ |
| Mixer | Original sound made in the browser; no temporary files | A listening check. Recordings can replace it: see [audio.md](audio.md) | Before launch | ☐ |
| Sharing | `public/images/social-preview.png`, with your name in rose | Approval | Before launch | ☐ |
| Icons | Made from the 500-pixel logo | The original vector file, only if it still exists | Optional | ☐ |
