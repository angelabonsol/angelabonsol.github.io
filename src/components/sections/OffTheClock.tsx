import { HobbyGallery } from "@/components/gallery/HobbyGallery";
import { Section } from "@/components/ui/Section";
import { hobbies } from "@/content/hobbies";
import { getPublished } from "@/lib/gallery";

export function OffTheClock() {
  return (
    <Section id="off-the-clock" title="Off the clock">
      <HobbyGallery categories={getPublished(hobbies)} />
    </Section>
  );
}
