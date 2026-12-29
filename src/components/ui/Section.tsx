import type { ReactNode } from "react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import styles from "./Section.module.css";

interface SectionProps {
  id: string;
  title: string;
  headingLevel?: 1 | 2;
  className?: string;
  children: ReactNode;
}

/** A page section with an anchor, a heading that names it, and standard spacing. */
export function Section({ id, title, headingLevel, className, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <Container className={styles.section}>
        <SectionHeading id={headingId} title={title} level={headingLevel} />
        {children}
      </Container>
    </section>
  );
}
