import type { Section, SectionId } from "@/types/content";

/** Homepage sections in page order. */
export const sections: readonly Section[] = [
  { id: "home", navLabel: "Home", title: "Home" },
  { id: "music", navLabel: "Music", title: "Mix a little" },
  { id: "journey", navLabel: "Journey", title: "My Journey" },
  { id: "about", navLabel: "About", title: "About me" },
  { id: "contact", navLabel: "Contact", title: "Let’s connect" },
];

export const sectionIds: readonly SectionId[] = sections.map(({ id }) => id);

const navOrder: readonly SectionId[] = ["home", "journey", "music", "about", "contact"];

/** The same sections in the order the navigation lists them. */
export const navSections: readonly Section[] = navOrder.flatMap((id) =>
  sections.filter((section) => section.id === id),
);

/** The anchor and heading for a section, ready to spread onto <Section>. */
export function getSection(id: SectionId): Pick<Section, "id" | "title"> {
  const section = sections.find((item) => item.id === id);
  if (!section) throw new Error(`Unknown section: ${id}`);
  return { id: section.id, title: section.title };
}
