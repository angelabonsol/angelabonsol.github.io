import { photosFrom } from "@/lib/photos";
import type { LeadershipContent } from "@/types/content";

export const leadership: LeadershipContent = {
  introduction:
    "My journey in technology has always included creating opportunities for others. I co-founded Sunflower Hack, helped build a community for students pursuing technology as President of Women in Tech, and later returned to the hackathon as a judge.",
  groups: [
    {
      title: "Pace Women in Tech",
      entries: [
        { period: "2020–2021", title: "President" },
        { period: "2018–2020", title: "Extended Executive Board Member" },
      ],
      album: { title: "Pace Women in Tech", photos: photosFrom("leadership/pace-wit-") },
    },
    {
      title: "Sunflower Hack",
      entries: [
        {
          period: "April 2023",
          title: "Judge",
          album: { title: "Sunflower Hack 2023", photos: photosFrom("leadership/judging-") },
        },
        {
          period: "2020–2021",
          title: "Event Director",
          album: {
            title: "Sunflower Hack 2021",
            photos: photosFrom("leadership/sunflower-hack-2021"),
          },
        },
        {
          period: "2019–2020",
          title: "Co-Founder and Operations",
          album: {
            title: "Sunflower Hack 2020",
            photos: photosFrom("leadership/sunflower-hack-2020"),
          },
        },
      ],
    },
    {
      title: "Mentorship",
      entries: [
        {
          period: "August 2018 – December 2019",
          title: "Seidenberg Peer Mentor",
          place: "Pace University",
          description:
            "Through the Seidenberg Peer Mentor Program, I supported first-year students as they transitioned from high school to college, helping them navigate their new academic environment and find their place in the community.",
          album: { title: "Peer mentorship", photos: photosFrom("leadership/peer-mentor-") },
        },
      ],
      note: "I have also mentored high school students in game development, which you can read about under Software Engineering.",
    },
    {
      // Newest first. To add an event, add an entry here, and its photos to photos.ts.
      title: "Hackathons and Conferences",
      entries: [
        {
          period: "2024 and 2023",
          title: "Women Impact Tech",
          role: "Attendee",
          description:
            "I attended Women Impact Tech in 2023 and 2024, continuing my involvement in the broader women in technology community beyond college.",
          album: {
            title: "Women Impact Tech",
            photos: photosFrom("leadership/women-impact-tech-"),
          },
        },
        {
          period: "March 2019",
          title: "The Scientista Foundation",
          role: "Conference Attendee",
          place: "Boston, Massachusetts",
          description: "Attended a conference and networking event.",
          album: {
            title: "The Scientista Foundation",
            photos: photosFrom("leadership/scientista-"),
          },
        },
        {
          period: "February 2019",
          title: "Hack(H)er413",
          role: "Participant",
          place: "University of Massachusetts Amherst",
          description:
            "Participated in a two-day hackathon and developed a website using HTML and CSS.",
          album: { title: "Hack(H)er413", photos: photosFrom("leadership/hackher413-") },
        },
      ],
    },
  ],
  press: [
    {
      title: "Meet Angela Bonsol",
      publication: "Pace University News",
      url: "https://www.pace.edu/news/meet-angela-bonsol",
    },
    {
      title: "Get to know Women in Tech at the University",
      publication: "The Pace Press",
      url: "https://thepacepress.org/4520/features/get-to-know-women-in-tech-at-the-university/",
    },
  ],
};
