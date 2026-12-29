# Changing the content

All text lives in `src/content/`. You never need to edit a component for the changes below, except where
noted.

## Every time

1. Run `npm run dev` and open http://localhost:3000. The page updates when you save.
2. Edit the file. Keep the quotation marks and commas.
3. Before publishing, run these. Each should finish without errors:

   ```sh
   npm run typecheck
   npm run lint
   npm test
   npm run build
   ```

Type `’` for an apostrophe inside text, as in `I’m`. If something breaks, `git diff` shows what changed.

## Where things are

| To change | File | Part |
| --- | --- | --- |
| Headline | `src/content/portfolio.ts` | `hero.headline` |
| Job title in search results and sharing | `src/content/portfolio.ts` | `role` |
| Availability | `src/content/portfolio.ts` | `hero.availability` |
| Hero introduction | `src/content/portfolio.ts` | `hero.introduction` |
| Biography, languages | `src/content/about.ts` | `lead`, `paragraphs`, `languages` |
| Jobs and their technologies | `src/content/experience.ts` | |
| Projects | `src/content/projects.ts` | |
| Floramorie | `src/content/floramorie.ts` | |
| Leadership, events, press | `src/content/leadership.ts` | |
| Captions and descriptions of imported photos | `src/content/photos.ts` | |
| Location and clock in the header | `src/content/portfolio.ts` | `location` |
| Degrees | `src/content/education.ts` | |
| Hobbies and cats | `src/content/hobbies.ts` | |
| LinkedIn, GitHub | `src/content/portfolio.ts` | `links` |
| Email, contact text | `src/content/contact.ts` | `email`, `introduction` |
| The math section | `src/content/music.ts` | `explanation` |

## Headline and availability

```ts
availability: "Open to contract opportunities",
headline: ["Full-stack", "software", "engineer"],
```

Each word of the headline is one line on a phone. The rose period is added for you.

## Biography

Each text in `paragraphs` becomes one paragraph:

```ts
lead: "I’m Angela, a software engineer based in New York.",
paragraphs: [
  "First paragraph.",
  "Second paragraph.",
],
```

## Employment

Add an entry in `src/content/experience.ts`. The newest goes first.

```ts
{
  position: "Software Engineer",
  organization: { label: "Employer", name: "Company name" },
  duration: "January 2027 – June 2028",
  // Clients or training within the job, newest first. Leave out if there are none.
  assignments: [{ period: "January 2027 – June 2028", title: "Client name", role: "Client assignment" }],
  description: "What I built, with what, and why it mattered.",
  technologies: ["Java", "React"],
},
```

## Technical skills

Skills appear with the job or project where you used them, in its `technologies` list. There is no separate
skills section yet; one is proposed in [content-review.md](content-review.md). Search engines read a
separate list, `knowsAbout` in `src/content/seo.ts`.

## Projects

Add an entry in `src/content/projects.ts`:

```ts
{
  title: "Project name",
  description: "What it does, in one or two sentences.",
  preview: {
    placeholder: "Project name",
    image: {
      src: "/images/hobbies/projects/project-name.webp",
      alt: "What the screenshot shows",
      width: 1800,
      height: 1125,
    },
  },
  technologies: ["TypeScript", "React"],
  status: "Live", // or "Released" or "In development"
  githubUrl: "https://github.com/…", // optional
  demo: { label: "Try it", href: "https://…" }, // optional
},
```

`featured: true` shows it larger. Prepare the picture with `npm run photos -- projects <file>`,
which prints its size.

## Floramorie

In `src/content/floramorie.ts`, `status` is the line under your title, and each division has its own
`status`. When something launches, change both, and keep them the same as on floramorie.com.

## Leadership

`groups` in `src/content/leadership.ts` holds the four subsections. To add a hackathon or conference, add an
entry to the last one. Leave out what you do not need:

```ts
{
  period: "April 2027",
  title: "Name of the event",
  role: "Participant",
  place: "City, State",
  description: "What you did there.",
},
```

Keep the newest first. For its photos, choose a name such as `event-name-2027-01`, add a line for each in
`src/content/photos.ts`, with the year as its `note`, and give the entry an album:

```ts
album: { title: "Name of the event", photos: photosFrom("leadership/event-name-") },
```

An entry without photos looks complete without them.

Articles go in `press`, with a `title`, `publication` and `url`.

## Photographs

Portraits, the Floramorie screenshot, event photos, cats, crafts, singing and the signature all work the same
way: put the original in `photo-imports/` and run `npm run photos:import`. See
[photo-import-guide.md](photo-import-guide.md). For paintings, baking and drinks, see [gallery.md](gallery.md).

Never copy a photo straight from your phone into `public/`, because it may contain your location.

A place without a photo is hidden on the website.

To hide a whole hobby, set its `published` to `false` in `src/content/hobbies.ts`. Crafts and music are hidden
this way: see [future-enhancements.md](future-enhancements.md). `order` decides which comes first.

## The cats

In `src/content/hobbies.ts`, `groups` holds Thor, Loki and Tasha, and `memorial` holds Trixie and Jackie, who
are never mixed with the others. The dates under their names are the `note` of each photo in
`src/content/photos.ts`.

## Résumé

1. In Word, remove the phone number if you do not want it public. Check the author under File, Properties.
2. Export as PDF.
3. Replace `public/documents/BonsolResume.pdf`, keeping the exact name, so every existing link still works.
4. Open it from the website once.

## Social links

```ts
links: [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/angelabonsol/" },
  { label: "GitHub", href: "https://github.com/angelabonsol" },
],
```

These appear in the contact section and also tell search engines which profiles are yours.

## Sharing preview

Replace `public/images/social-preview.png` with another PNG of 1200 x 630. If its words change, update `alt`
in `src/content/seo.ts`. Services remember old pictures: see [seo.md](seo.md).
