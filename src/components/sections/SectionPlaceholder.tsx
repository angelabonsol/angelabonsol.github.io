import { Section } from "@/components/ui/Section";
import { getSection } from "@/content/sections";
import type { SectionId } from "@/types/content";
import styles from "./SectionPlaceholder.module.css";

/** Temporary: gives navigation a target until the real section is built. */
export function SectionPlaceholder({ id }: { id: SectionId }) {
  return (
    <Section {...getSection(id)}>
      <p className={`label ${styles.note}`}>In development</p>
    </Section>
  );
}
