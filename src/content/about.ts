import { findPhoto } from "@/lib/photos";
import type { AboutContent } from "@/types/content";

export const about: AboutContent = {
  lead: "I’m Angela, a software engineer based in New York.",
  paragraphs: [
    "I was born in the Philippines and moved to the United States when I was nine. These days, I split my time between writing software and building Floramorie.",
    "I’ve always loved creating things people can use, whether that’s a web application, a handmade card, or an experience that brings people together.",
  ],
  languages: ["English", "Tagalog", "Spanish"],
  signature: "Angela",
  signatureImage: findPhoto("about/signature")?.image,
  photo: {
    placeholder: "New York photograph to come",
    image: findPhoto("about/new-york")?.image,
  },
};
