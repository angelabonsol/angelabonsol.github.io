import { findPhoto } from "@/lib/photos";
import type { FloramorieContent } from "@/types/content";

/** Division descriptions and statuses follow floramorie.com. */
export const floramorie: FloramorieContent = {
  role: "Founder & Software Engineer Lead",
  introduction:
    "Floramorie is a creative lifestyle company powered by its own technology. As its founder and software engineer lead, I bring together software engineering, creative production and community-focused learning.",
  status: "Coming soon 2027",
  preview: {
    placeholder: "Floramorie website preview to come",
    image: findPhoto("floramorie/floramorie-website")?.image,
  },
  technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  divisions: [
    {
      name: "Digital Studio",
      description: "Website development and digital solutions for individuals and businesses.",
      status: "First offering",
    },
    {
      name: "Creative Studio",
      description: "Thoughtfully designed products and experiences, driven by technology.",
      status: "Coming in the future",
    },
    {
      name: "Linda’s Garden",
      description: "A community initiative for learning, networking and shared experiences.",
      status: "Growing soon",
    },
  ],
  website: { label: "Visit floramorie.com", href: "https://floramorie.com" },
};
