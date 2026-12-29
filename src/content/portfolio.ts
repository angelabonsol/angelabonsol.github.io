import { findPhoto } from "@/lib/photos";
import type { Portfolio } from "@/types/content";

export const portfolio: Portfolio = {
  name: "Angela Bonsol",
  role: "Full-Stack Software Engineer",
  siteUrl: "https://angelabonsol.com",
  description:
    "Explore Angela Bonsol’s software engineering portfolio, interactive projects, technical leadership and creative work across Java, TypeScript and React.",
  resumeUrl: "/documents/BonsolResume.pdf",
  location: { label: "New York, NY", timeZone: "America/New_York" },
  hero: {
    availability: "Open to contract opportunities",
    headline: ["Full-stack", "software", "engineer"],
    introduction:
      "Hi, I’m Angela! I’m a recent master’s graduate in Software Engineering and Development with 2½ years of full-stack development experience in financial services. I work primarily with Java, JavaScript, TypeScript and React, and enjoy exploring where technology meets creativity.",
    // The previous photo returns if the headshot is ever taken away.
    image: findPhoto("about/headshot")?.image ?? {
      src: "/images/BonsolHeadshot.webp",
      alt: "Angela Bonsol smiling with arms crossed, with city lights at night behind",
      width: 554,
      height: 487,
      position: "50% 35%",
      widePosition: "55% 50%",
    },
  },
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/angelabonsol/" },
    { label: "GitHub", href: "https://github.com/angelabonsol" },
  ],
};
