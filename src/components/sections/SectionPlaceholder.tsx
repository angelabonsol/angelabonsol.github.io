import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Section } from "@/types/content";
import styles from "./SectionPlaceholder.module.css";

/** Temporary: gives navigation a target until the real section is built. */
export function SectionPlaceholder({ section }: { section: Section }) {
  const headingId = `${section.id}-heading`;
  return (
    <section id={section.id} aria-labelledby={headingId}>
      <Container className={styles.placeholder}>
        <SectionHeading id={headingId} title={section.title} />
        <p className="label">In development</p>
      </Container>
    </section>
  );
}
