import type { Experience } from "@/types/content";

export const experience: readonly Experience[] = [
  {
    position: "Full-Stack Developer",
    organization: { label: "Employer", name: "Collabera" },
    duration: "August 2021 – June 2024",
    description:
      "I bring 2½ years of full-stack development experience in financial services. Through Collabera, I developed web applications and APIs for our client, Ally Financial.",
    assignments: [
      {
        period: "January 2022 – June 2024",
        title: "Ally Financial",
        role: "Client assignment, 2½ years",
      },
      {
        period: "August 2021 – December 2021",
        title: "Cognixia JUMP Training Program",
        role: "Training",
      },
    ],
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
      "I analyzed reviews and social media posts written in Tagalog about client products, then turned the results into reports and presentations with Excel, PowerPoint and Gephi.",
    technologies: ["Excel", "PowerPoint", "Gephi"],
  },
  {
    position: "Game Development Student Mentor",
    organization: { label: "Organization", name: "Pace University" },
    duration: "2 weeks",
    description:
      "I introduced high school students to game development through Unity and C#, helping them explore programming through interactive projects.",
    technologies: ["Unity", "C#"],
  },
];
