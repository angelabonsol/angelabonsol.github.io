# Launch checklist

In order of importance within each part. Questions with numbers are in
[content-review.md](content-review.md#14-decisions-that-still-need-you).

## Privacy, first

- [ ] **10 photos on the current website show where they were taken.** Launching fixes this on the domain,
  because the new site uses cleaned copies. If launch is not soon, clean them on the old site now.
- [ ] Decide whether to also clean the originals in `images/`. They stay visible in the public repository, and
  in its history.

## Required before launch

**Angela**

- [x] The public résumé stays as it is for now: your decision, December 29, 2026. It still says that the master's
  degree is in progress, and gives another employer and job title than the website
- [x] The public résumé keeps the phone number (26)
- [ ] Decide whether the old Word résumé and picture may be removed
- [ ] Check that the new résumé and LinkedIn agree with the website: employer, title and dates (2, 3, 4)
- [x] Availability: contract opportunities (1)
- [ ] Approve the Collabera description (5, 6)
- [x] Import your photographs. Photos still to come do not block the launch: see
  [future-enhancements.md](future-enhancements.md)
- [ ] Approve the captions, and confirm that the people in the event photos agree, above all the three named in
  the 2021 Sunflower Hack team picture
- [ ] Approve the social sharing image and the photos with names or known characters (25)
- [x] Floramorie title (15)
- [ ] Look at the whole site on your own phone, and play the mixer with sound
- [ ] Open the Pace Press link once by hand

**Claude, after your answers**

- [x] Hide placeholders
- [ ] Apply the remaining approved text
- [ ] Run every check again
- [x] GitHub Actions workflow, deployment and rollback instructions. See [deployment.md](deployment.md)

**Together, with your approval for each step.** The exact commands are in
[deployment.md](deployment.md#first-release).

- [ ] Keep the private notes out of the public repository
- [ ] Commit. Everything since phase 04C is still uncommitted, and exists only on this computer
- [ ] Save the old website as a tag and a branch
- [ ] Change the Pages source to GitHub Actions, before merging
- [ ] Merge into `master`, push, and watch the workflow
- [ ] Check the live website, and the old addresses

## Recommended before launch

- [ ] Choose a biography (22)
- [ ] Add the technical skills section (9, 10)
- [ ] Add a résumé link to the hero
- [x] Leadership timeline and peer mentoring (17, 18)
- [ ] Update the Floramorie description (16)
- [ ] Descriptions for FallingSnowman and MeowMeowClick (13)
- [ ] Show the email address as text
- [ ] Try the site once with VoiceOver: Command and F5 on a Mac
- [ ] Compare with your mockups, if you still have them
- [ ] Decide whether to remove 50 MB of unused photo copies

## After launch

- [ ] Replace the résumé PDF, keeping its name
- [ ] Google Search Console and rich results test. See [seo.md](seo.md)
- [ ] Check the preview on LinkedIn, Facebook and a messaging app
- [ ] Add the website to LinkedIn, GitHub, itch.io and the résumé
- [ ] Publish the mixer case study, and Pley if possible (11, 12)
- [ ] Real visitors' speed, in Search Console after some weeks
- [ ] Remove the old website's files from the root, once the new one has been stable
- [ ] Update Node from 22 to 24 before April 30, 2027
