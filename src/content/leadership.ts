import type { LeadershipContent } from "@/types/content";

export const leadership: LeadershipContent = {
  introduction:
    "My journey in technology has always included creating opportunities for others. As President of Women in Tech, I helped build a community for students pursuing technology and co-founded Sunflower Hack, later returning as a judge.",
  presidency: {
    organization: "Women in Tech",
    school: "Pace University",
    role: "President",
    // From the original website.
    period: "2020–2021",
  },
  hackathon: {
    organization: "Sunflower Hack",
    role: "Co-Founder",
    timeline: [
      { period: "April 2023", title: "Hackathon Judge" },
      { period: "2020–2021", title: "Event Director" },
      { period: "2019–2020", title: "Operations" },
    ],
  },
  photos: [
    { placeholder: "Event photo to come" },
    { placeholder: "Event photo to come" },
    { placeholder: "Event photo to come" },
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
