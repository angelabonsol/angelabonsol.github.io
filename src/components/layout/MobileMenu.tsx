"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { SectionId } from "@/types/content";
import { NavLinks } from "./NavLinks";
import styles from "./MobileMenu.module.css";

export function MobileMenu({ activeId }: { activeId: SectionId | null }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // Closes when a tap or keyboard focus lands anywhere outside the menu.
    const onOutside = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = () => setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={styles.root}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.icon} />
      </button>
      <div id={panelId} className={styles.panel} data-open={open}>
        <nav className={styles.clip} aria-label="Main">
          <NavLinks
            activeId={activeId}
            className={styles.list}
            linkClassName={styles.link}
            onSelect={() => setOpen(false)}
          />
        </nav>
      </div>
    </div>
  );
}
