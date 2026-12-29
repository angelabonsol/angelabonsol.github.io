import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey/Journey";
import { SectionPlaceholder } from "@/components/sections/SectionPlaceholder";

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <SectionPlaceholder id="music" />
      <Journey />
      <About />
      <Education />
      <SectionPlaceholder id="contact" />
    </main>
  );
}
