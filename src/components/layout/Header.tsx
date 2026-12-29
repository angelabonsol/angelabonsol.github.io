import Link from "next/link";
import { portfolio } from "@/content/portfolio";
import styles from "./Header.module.css";
import { LocalTime } from "./LocalTime";
import { Navigation } from "./Navigation";

/** A masthead over the navigation on desktop, and one slim row on phones. */
export function Header() {
  const { name, location } = portfolio;
  return (
    <header className={styles.header}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <div className={styles.masthead}>
        <p className={styles.detail}>{location.label}</p>
        <Link href="/#home" className={styles.wordmark}>
          {name}
        </Link>
        <p className={styles.detail}>
          <span className="visually-hidden">Local time: </span>
          <LocalTime timeZone={location.timeZone} />
        </p>
      </div>
      <Navigation />
    </header>
  );
}
