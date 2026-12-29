import type { FloramorieContent } from "@/types/content";

/** Division descriptions and statuses follow floramorie.com. */
export const floramorie: FloramorieContent = {
  role: "Founder & Technical Lead",
  introduction:
    "Floramorie is a creative lifestyle company powered by its own technology. As its founder and technical lead, I bring together software engineering, creative production and community-focused learning.",
  status: "Coming soon 2027",
  preview: { placeholder: "Floramorie website preview to come" },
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
