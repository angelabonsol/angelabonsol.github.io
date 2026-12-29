import type { ReactNode } from "react";
import { Arrow } from "./Arrow";
import styles from "./Button.module.css";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "text";
  arrow?: "down" | "up-right";
  /** Opens in a new tab and tells screen readers so. */
  external?: boolean;
}

/** A call to action. It navigates, so it renders a link rather than a <button>. */
export function Button({ href, children, variant = "solid", arrow, external }: ButtonProps) {
  return (
    <a
      href={href}
      className={`${styles.button} ${styles[variant]}`}
      {...(external && { target: "_blank", rel: "noopener" })}
    >
      <span className={styles.caption}>{children}</span>
      {arrow && (
        <span className={`${styles.arrow} ${styles[arrow]}`}>
          <Arrow direction={arrow} />
        </span>
      )}
      {external && <span className="visually-hidden">(opens in a new tab)</span>}
    </a>
  );
}
