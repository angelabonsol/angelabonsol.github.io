import type { ContentLink, Portfolio } from "@/types/content";

export const portfolio: Portfolio = {
  name: "Angela Bonsol",
  role: "Full-stack software engineer",
  siteUrl: "https://angelabonsol.com",
  description:
    "Full-stack software engineer, entrepreneur, creative, and technology community leader.",
  resumeUrl: "/documents/BonsolResume.pdf",
  hero: {
    availability: "Open to contract work",
    headline: ["Full-stack", "software", "engineer"],
    introduction:
      "Hi, I’m Angela. I build web apps and APIs with Java, TypeScript and React. I spent 2½ years at Collabera working with our client, Ally Financial.",
    image: {
      src: "/images/BonsolHeadshot.webp",
      alt: "Angela Bonsol smiling with arms crossed, with city lights at night behind",
      width: 554,
      height: 487,
    },
  },
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/angelabonsol/" },
    { label: "GitHub", href: "https://github.com/angelabonsol" },
  ],
};

export const featuredArticles: readonly ContentLink[] = [
  {
    label: "Pace University News: Meet Angela Bonsol",
    href: "https://www.pace.edu/news/meet-angela-bonsol",
  },
  {
    label: "Pace Press: Get to know Women in Tech at the University",
    href: "https://thepacepress.org/4520/features/get-to-know-women-in-tech-at-the-university/",
  },
  {
    label: "JUMP For Women: November Newsletter (PDF)",
    href: "/documents/JumpArticle.pdf",
  },
];
