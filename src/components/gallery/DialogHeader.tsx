import { JumpLink } from "@/components/ui/JumpLink";
import type { PhotoAlbum } from "@/types/gallery";
import styles from "./DialogHeader.module.css";

interface DialogHeaderProps extends Omit<PhotoAlbum, "photos"> {
  /** The dialog is named by `${id}-title` and described by `${id}-description`. */
  id: string;
  onClose: () => void;
}

export function DialogHeader({ id, title, description, link, onClose }: DialogHeaderProps) {
  return (
    <header className={styles.header}>
      <div>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
          <span className="stop">.</span>
        </h2>
        {description && (
          <p id={`${id}-description`} className={styles.description}>
            {description}
          </p>
        )}
        {link && (
          <JumpLink href={link.href} className={styles.link} onJump={onClose}>
            {link.label}
          </JumpLink>
        )}
      </div>
      <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
        <svg width="22" height="22" viewBox="0 0 16 16" stroke="currentColor" aria-hidden="true">
          <path d="m3 3 10 10M13 3 3 13" strokeWidth="1.25" />
        </svg>
      </button>
    </header>
  );
}
