import type { Experience } from "@/types/content";

export const experience: readonly Experience[] = [
  {
    position: "Full-Stack Developer",
    organization: { label: "Employer", name: "Collabera" },
    client: "Ally Financial",
    duration: "2½ years",
    description:
      "I developed web applications and APIs within the financial services industry, working with Ally Financial through Collabera.",
    // From the résumé's Ally Financial entry.
    technologies: ["Java", "TypeScript", "React", "Angular", "NestJS", "SQL"],
    press: [
      {
        title: "An Interview with a JUMPro",
        publication: "JUMP for Women newsletter, November 2023 (PDF)",
        url: "/documents/JumpArticle.pdf",
      },
    ],
  },
  {
    position: "Data Analyst Intern",
    organization: { label: "Company", name: "Cambrian Analytics" },
    duration: "3 months",
    // From the résumé and the Pace University feature.
    description:
      "I analyzed reviews and social media posts written in Tagalog about client products, then presented the findings in reports.",
    technologies: ["Excel", "PowerPoint", "Gephi"],
  },
  {
    position: "Game Development Student Mentor",
    organization: { label: "Organization", name: "Pace University" },
    duration: "2 weeks",
    description:
      "I mentored high school students as they explored game development and learned to build their own games.",
  },
];
