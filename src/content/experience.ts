import type { JourneyCategory } from "@/types/content";

export const journey: readonly JourneyCategory[] = [
  {
    id: "software-engineering",
    title: "Software Engineering",
    entries: [
      {
        title: "Full-Stack Developer",
        organization: "Collabera",
        client: "Ally Financial",
        period: "2½ years",
      },
      {
        title: "Data Analyst Intern",
        organization: "Cambrian Analytics",
        period: "3 months",
      },
      {
        title: "Game Development Student Mentor",
        organization: "Pace University",
        period: "2 weeks",
        summary: "Mentored high school students.",
      },
    ],
  },
  {
    id: "floramorie",
    title: "Floramorie",
    entries: [{ title: "Founder and Technical Lead", organization: "Floramorie" }],
    focusAreas: [
      "Entrepreneurship",
      "Software engineering",
      "Product development",
      "Creative technology",
    ],
  },
  {
    id: "women-in-tech",
    title: "Women in Tech",
    entries: [
      { title: "President", organization: "Women in Tech" },
      { title: "Co-Founder", organization: "Sunflower Hack" },
      { title: "Operations", organization: "Sunflower Hack", period: "2019–2020" },
      { title: "Event Director", organization: "Sunflower Hack", period: "2020–2021" },
      { title: "Hackathon Judge", organization: "Sunflower Hack", period: "April 2023" },
    ],
  },
];
