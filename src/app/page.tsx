import { Hero } from "@/components/sections/Hero";
import { SectionPlaceholder } from "@/components/sections/SectionPlaceholder";
import { sections } from "@/content/sections";

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      {sections
        .filter(({ id }) => id !== "home")
        .map((section) => (
          <SectionPlaceholder key={section.id} section={section} />
        ))}
    </main>
  );
}
