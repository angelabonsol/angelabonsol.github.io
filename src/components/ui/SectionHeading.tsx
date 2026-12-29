import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  id: string;
  title: string;
  /** 1 only on a page that has no other main heading. */
  level?: 1 | 2;
}

/** A section title ending in the rose period used across the site. */
export function SectionHeading({ id, title, level = 2 }: SectionHeadingProps) {
  const Heading = `h${level}` as const;
  return (
    <Heading id={id} className={styles.heading}>
      {title}
      <span className="stop">.</span>
    </Heading>
  );
}
