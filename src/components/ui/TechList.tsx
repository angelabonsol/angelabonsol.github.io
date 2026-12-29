import styles from "./TechList.module.css";

export function TechList({ items }: { items: readonly string[] }) {
  return (
    <ul className={styles.list} aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
