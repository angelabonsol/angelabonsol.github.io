import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  id: string;
  title: string;
}

/** A section title ending in the rose period used across the site. */
export function SectionHeading({ id, title }: SectionHeadingProps) {
  return (
    <h2 id={id} className={styles.heading}>
      {title}
      <span className="stop">.</span>
    </h2>
  );
}
