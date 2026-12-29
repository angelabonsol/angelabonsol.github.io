import type { ContactContent } from "@/types/content";
import { portfolio } from "./portfolio";

export const contact: ContactContent = {
  introduction: "Have a project in mind? Let’s talk about how I can help.",
  email: "angelabonsol1@gmail.com",
  links: [...portfolio.links, { label: "Résumé", href: portfolio.resumeUrl }],
};
