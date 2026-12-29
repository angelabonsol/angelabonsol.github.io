"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import styles from "./Navigation.module.css";

/** Both layouts are in the HTML; CSS shows one, so nothing shifts during hydration. */
export function Navigation() {
  const activeId = useActiveSection();

  return (
    <>
      <nav className={styles.bar} aria-label="Main">
        <NavLinks activeId={activeId} className={styles.list} linkClassName={styles.link} />
      </nav>
      <MobileMenu activeId={activeId} />
    </>
  );
}
