import type { Portfolio } from "@/types/content";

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
