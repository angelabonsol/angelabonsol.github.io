import Link from "next/link";
import { portfolio } from "@/content/portfolio";
import { Navigation } from "./Navigation";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <div className={styles.brand}>
        <Link href="/#home" className={styles.wordmark}>
          {portfolio.name}
        </Link>
      </div>
      <Navigation />
    </header>
  );
}
