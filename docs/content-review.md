# Content review

For Angela, December 29, 2026. Updated the same day with your answers from milestones 06C.2 and 06C.3.
**Start with [part 14](#14-decisions-that-still-need-you), the short list of what is still open.**

**Sources:** the website's content files; both résumé files; the original website;
[Meet Angela Bonsol](https://www.pace.edu/news/meet-angela-bonsol) (Pace, 2022); the JUMP for Women
newsletter (2023); and [floramorie.com](https://floramorie.com), all read on this date. The Pace Press
blocks automated reading, so open that link yourself once.

## 1. Resolved

| Question | Your answer, now on the website |
| --- | --- |
| 1. Availability | "Open to contract opportunities". Contract only; no full-time wording anywhere |
| Contact text | "Have a project in mind? Let's talk about how I can help." |
| Hero introduction | Your text, without Collabera or Ally Financial |
| 2. Employer | Collabera, August 2021 – June 2024 |
| 3. Job title | Full-Stack Developer |
| 4. Training | Cognixia JUMP Training Program, August 2021 – December 2021 |
| 4. Client assignment | Ally Financial, January 2022 – June 2024: 2½ years |
| Cambrian Analytics | The verified description, from part 4 |
| 8. Game development mentoring | Two weeks, with Unity and C#, and your description |
| 6. Pace Women in Tech | President 2020–2021; Extended Executive Board Member 2018–2020 |
| 15. Floramorie title | Founder & Software Engineer Lead. floramorie.com was not changed |
| 17. First hackathon role | Co-Founder and Operations, 2019–2020 |
| 18. Peer mentoring | Added: August 2018 – December 2019. Hack(H)er413 and Scientista added too |
| 21. Alpha Chi | Not included |
| 23. Languages | English, Tagalog and Spanish, in About me, without levels |
| 24. Photographs | You will provide them. Missing ones are hidden. See [photo-import-guide.md](photo-import-guide.md) |
| 26. Phone number | Stays on the public résumé. Not in the contact section |
| 27. Email | Your Gmail address stays |
| 28. Old editor credit | Not on the new website |
| The math behind the mix | Always visible, as five topics with a demonstration each |
| Header | Rose #B92048 wordmark, New York and its time. No line or flower beneath |

## 2. Where the current résumé PDF differs

The public PDF is from March 2026. Please check that your new one agrees with the website:

| Topic | Website | Résumé PDF, March 2026 |
| --- | --- | --- |
| Employer and client | Collabera, client Ally Financial | "Ally Financial – Ascendion" |
| Job title | Full-Stack Developer | Software Developer III |
| Dates | Training August – December 2021, client January 2022 – June 2024 | August 2021 – June 2024, as one job at Ally Financial |
| Master's degree | 2026, "recent master's graduate" | "September 2024 – Present" |
| President | 2020–2021 | President/Event Director, September 2018 – May 2021 |

The last two matter most. The homepage says you have graduated, and the résumé says you have not.

floramorie.com calls you Founder & Chief Executive Officer and says you returned to school in 2023. You asked
not to change that site, so a visitor who opens both will see two titles.

## 3. Hero

Settled. See part 1.

## 4. Drafts: professional experience

Every statement comes from your résumé or the Pace article. Words such as "helped" are kept where the
résumé says "contributed" or "assisted".

### Collabera, client Ally Financial

> I worked on Ally Financial's web applications, from the interface to the APIs. I helped build a React
> application, including its micro frontends and GitLab CI/CD pipeline, and maintained an Angular
> application. I wrote REST APIs with Java and NestJS, worked with SQL, and tested with Jest and Mockito
> as part of an agile team.

Technologies: Java, JavaScript, TypeScript, React, Next.js, Angular, NestJS, SQL, Jest, Mockito, GitLab
CI/CD.

**Missing:** what the applications did, which problem you are proudest of solving, and what you learned.
Those are what an interviewer asks about. See questions 5 to 7.

### Cambrian Analytics (now on the website)

> I analyzed reviews and social media posts written in Tagalog about client products, then turned the
> results into reports and presentations with Excel, PowerPoint and Gephi.

This adds the tools' purpose. The use of Tagalog is worth keeping: few applicants can say it.

## 5. Recommendation: a technical skills section

Skills are now scattered over 9 small lists, so nobody can see the whole picture. I recommend a third
part, *Technical skills*, between *Professional experience* and *Personal projects*: a label on the left,
plain words on the right, and thin lines, the same as the experience entries. No bars, ratings or logos.

Grouping by **where you used it** shows experience honestly without ratings:

| Label | Skills |
| --- | --- |
| At work | Java, JavaScript, TypeScript, SQL, React, Next.js, Angular, NestJS, REST APIs, HTML, CSS, Jest, Mockito, GitLab CI/CD |
| In my own projects | Web Audio API, Canvas, React, Next.js, TypeScript, Tailwind CSS, Unity |
| In my studies | Spring Boot, AWS, Postman, Android, Python, C, C++, C#, R |

If you prefer your categories (Languages, Frontend, Backend and data, Tools and testing), they use the
same layout.

### Evidence for each skill you listed

| Skill | Evidence | Use it? |
| --- | --- | --- |
| Java, JavaScript, TypeScript, SQL | Résumé, professional | Yes |
| React, Next.js, Angular, HTML, CSS, REST APIs | Résumé, professional | Yes |
| Postman, AWS | Résumé, one academic project (Pley) | Yes, as studies |
| Web Audio API, Canvas, mathematical visualization | This website | Yes, as own projects |
| Git, GitHub | This repository; GitLab at work | Yes |
| PostgreSQL | Only "pgAdmin", a PostgreSQL tool | Ask |
| JUnit | Not on the résumé, which lists Mockito | Ask |
| Express, Firebase, Prisma, Vitest | Not found anywhere | Ask |

**On your résumé but not in your list:** NestJS, Jest, Mockito, GitLab CI/CD, Spring Boot and Unity. The
first four are professional experience and among your strongest points.

## 6. Draft: the Interactive Audio Mixer as a case study

The project entry is updated. This longer version could become a panel under it, or its own page. All of
it describes code that exists; details are in [dj-console.md](dj-console.md).

> **The problem.** A portfolio lists skills. I wanted a visitor to be able to try one.
>
> **The idea.** A DJ console that looks like a real object and works like one, with the mathematics behind
> it visible on its screen.
>
> **The approach.** The browser synthesizes every sound with the Web Audio API, so there are no recordings.
> A plain TypeScript engine owns the state, and React only displays it. Anything that changes many times a
> second, such as the records and the flower, bypasses React.
>
> **The hard parts.**
> - *Staying in time.* Both decks calculate their position from one shared audio clock, so they cannot
>   drift apart.
> - *Scratching.* A custom processor on the audio thread plays the track at the speed of your hand,
>   forward or backward. Let go, and the deck is still on the beat, because it never stopped underneath.
> - *Even volume.* The crossfader uses sine and cosine, so the total power stays level.
>
> **The mathematics.** The flower is a rose curve, *r = a cos(kθ)*. A Fast Fourier Transform splits the
> music into bass, midrange and treble, and each moves a different part of it.
>
> **For everyone.** Every gesture has a button and a keyboard alternative, motion can be switched off, and
> nothing plays until you ask.

**Before publishing it,** be ready to explain each part in an interview, and decide how you want to
describe the use of AI assistance in building it. Interviewers now often ask.

### Other case studies worth writing

| Project | Why | Needs |
| --- | --- | --- |
| Pley, team of five | Java, Spring Boot, SQL, React and AWS in one project, and you were Product Owner | Screenshots or a repository |
| Floramorie's website | Shows product and technical decisions | Your approval on what is public |
| Sound(E)scape | Teamwork and game design | A few sentences from you |

## 7. Floramorie

**Accurate:** the three divisions, their statuses and "Coming soon 2027" all match floramorie.com, and no
customers or sales are claimed. Two things to improve:

- The green placeholder now shows only while developing. The screenshot takes its place once imported.
- It says what the company is, but hardly what you *do*. A draft, to approve only if every part is true:

> Floramorie is a creative lifestyle company powered by its own technology. As its founder and software
> engineer lead, I plan the product, gather requirements, make the architecture decisions and develop the website.
> The company is preparing to launch in 2027, beginning with Digital Studio.

## 8. Women in Tech and leadership

Done: the section has four parts, Pace Women in Tech, Sunflower Hack, Mentorship, and Hackathons and Conferences,
each with room for photos. The introduction is unchanged. An alternative that tells it as a progression:

> I started by mentoring first-year students. Then I co-founded Sunflower Hack, became President of Women in
> Tech, and directed the hackathon when it went virtual for the first time. In 2023 I came back as a judge.

**The JUMP interview** is linked under Collabera. It is warm, but one answer describes feeling
overwhelmed by deadlines. Reread it as a hiring manager would, then keep it or move it to *Press*.

## 9. Biography: three drafts

The current one stays until you choose. The signature and layout do not change.

**A. Professional and concise**

> I'm Angela, a full-stack software engineer based in New York.
>
> I like the whole path from an idea to something people can use. I've built web applications and APIs for a
> financial services client, led a student technology community, and I'm now building a company of my own,
> Floramorie.
>
> I was born in the Philippines, moved to the United States when I was nine.

**B. Personal and storytelling**

> I'm Angela, and I've always been a maker.
>
> I was born in the Philippines and moved to the United States when I was nine. It took a while to feel I
> belonged. I found that feeling again in college, in a computer science lounge full of people who liked
> building things as much as I did, and I've tried to create it for others ever since.
>
> These days I write software in New York, run a small company called Floramorie, and still can't pass a good
> sheet of paper without wanting to make a card out of it.

**C. Balanced, recommended**

> I'm Angela, a software engineer based in New York.
>
> I was born in the Philippines and moved to the United States when I was nine. I studied computer science,
> found my people in Women in Tech, and went on to build software professionally. Now I'm also building
> Floramorie, where engineering and creativity finally share a desk.
>
> When I'm not coding, I'm singing, painting or making something by hand. I love creating things people can
> use, whether that's a web application, a handmade card, or an experience that brings people together.

The languages and the feeling of belonging come from the Pace article. "Can't pass a good sheet of paper"
is my invention, for tone, so replace it with something true.

## 10. Education

| Website | Word résumé | Match |
| --- | --- | --- |
| M.S. Software Engineering & Development, Summa Cum Laude, Pace University, 2026 | Master of Science (MS) Software Engineering and Development, Summa Cum Laude, May 2026 | Yes |
| B.S. Computer Science, Cum Laude, Pace University, 2021 | Bachelor of Science (BS) Computer Science, Cum Laude, Alpha Chi, May 2021 | Yes |

The public PDF is older and lacks the master's honors and end date. I had no diploma or transcript, so
please compare the exact degree title with yours. Optional: name the school, Seidenberg School of Computer
Science and Information Systems. Alpha Chi is left out, as you asked.

## 11. Photographs

Names, folders and shapes are in [photo-import-guide.md](photo-import-guide.md).

| Asset | Status |
| --- | --- |
| Headshot, New York, Floramorie, leadership, cats | Imported. Questions about them are in [content-checklist.md](content-checklist.md#photographs) |
| Crafts, singing | Later: [future-enhancements.md](future-enhancements.md) |
| Signature | A script font, until you import `signature.png` |
| Artwork, 10 photos | Ready. Mickey snowman and Hunger Games show others' characters; a name is visible on Mountain sunset |
| Baking, 9 photos | Ready. A personal message is visible on Birthday cupcakes |
| Mixology, 11 photos, and 5 game previews | Ready |
| Social sharing preview | Your name is now rose. It needs your approval |

## 12. Résumé

| Check | Result |
| --- | --- |
| Résumé button | Opens `/documents/BonsolResume.pdf`, the intended public file |
| Is that file current? | **No.** It is from March 2026. The Word file is newer |
| Contact details | Same email, LinkedIn, GitHub and website. The PDF also shows a phone number |
| Skills | Missing from the website: Spring Boot, Jest, Mockito, GitLab CI/CD, Python and others. Missing from the résumé: Next.js and NestJS in the skills list, though both are in the job description |
| Floramorie | Not on the résumé |
| Sunflower Hack | Only "two consecutive successful hackathons", without the name |
| Wording | Tenses are mixed in the Ally entry ("Contributed", "Utilizing"). "expertise on" should be "expertise in" |

## 13. Privacy

| Concern | Files | Public now? | Suggested action |
| --- | --- | --- | --- |
| Photos contain the location where they were taken | 4 in `images/artist/`, 6 in `images/mixology/`; listed in [qa-report.md](qa-report.md) | **Yes** | Replace with copies without location |
| Phone number | `BonsolResume.pdf`, `BonsolResume.docx` in `documents/`; `images/BonsolResume.png`; and the copies in `public/` | **Yes** | Kept on the PDF, as you decided. The Word file and picture are still open |
| Another person's name in hidden properties, as the author | `BonsolResume.docx` | **Yes** | Remove the Word file, or clear its properties |
| Personal email address | Contact section, résumé | Yes | None. You decided to keep it |
| Third-party publication hosted by us | `JumpArticle.pdf` | Yes | Confirm you may host it |

**Not found:** home addresses, immigration or identity documents, financial information or internal business
documents. The new website's gallery photos contain no location data. Removing a file does not remove it from the
repository's public history; that is a separate decision.

### Older copies, for your decision

Nothing was deleted. All of these are public today, and all but the first are also in the new website:

| File | What it is |
| --- | --- |
| `documents/BonsolResume.pdf` | The old website's copy of the résumé PDF |
| `documents/BonsolResume.docx`, `public/documents/BonsolResume.docx` | The Word file, with a phone number and another person's name as author |
| `images/BonsolResume.png`, `public/images/BonsolResume.png` | A picture of the old résumé, with a phone number |

I recommend removing the Word file and the picture from `public/` before launch. No page links to them.

## 14. Decisions that still need you

Numbers are from the first version of this list. Everything not listed is settled.

### Before launch

| # | Decision | My suggestion |
| --- | --- | --- |
| | May the old Word résumé and picture be removed from `public/`? | Yes |
| 25 | Do you approve the social sharing image, the drawings of known characters, and the two photos with names? | Yes to all but the photo names, which only you can judge |
| 19 | Have the people in the event and mentoring photos agreed to be shown? | Ask before importing |
| 22 | Biography A, B, C, or keep the current one? | C, or keep |

### Whenever you like

| # | Decision |
| --- | --- |
| 5, 6, 7 | What did the Ally Financial applications do, which problem are you proudest of solving, and what did you learn? |
| 9, 10 | Add a technical skills section? Where did you use Express, PostgreSQL, Firebase, Prisma, JUnit and Vitest? |
| 11 | Publish the mixer case study, as a panel or a page? |
| 12 | May Pley or AccuPlanner appear? |
| 13 | One sentence each for FallingSnowman and MeowMeowClick |
| 14 | Link this website's code on GitHub? |
| 16 | Is every task in the part 7 draft something you do today? |
| 20 | Did the master's program begin in 2023 or 2024? The website shows only the year you finished |
| 21 | Name the Seidenberg School under Education? |
