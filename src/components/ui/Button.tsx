import type { ReactNode } from "react";
import { Arrow } from "./Arrow";
import styles from "./Button.module.css";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "text";
  arrow?: "down" | "up-right";
}

/** A call to action. It navigates, so it renders a link rather than a <button>. */
export function Button({ href, children, variant = "solid", arrow }: ButtonProps) {
  return (
    <a href={href} className={`${styles.button} ${styles[variant]}`}>
      <span className={styles.caption}>{children}</span>
      {arrow && (
        <span className={`${styles.arrow} ${styles[arrow]}`}>
          <Arrow direction={arrow} />
        </span>
      )}
    </a>
  );
}
