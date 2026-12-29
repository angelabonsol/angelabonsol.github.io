import { Arrow } from "@/components/ui/Arrow";
import { portfolio } from "@/content/portfolio";
import { navSections } from "@/content/sections";
import type { SectionId } from "@/types/content";

interface NavLinksProps {
  activeId: SectionId | null;
  className?: string;
  linkClassName?: string;
  onSelect?: () => void;
}

/** The link list shared by the desktop bar and the mobile menu. */
export function NavLinks({ activeId, className, linkClassName, onSelect }: NavLinksProps) {
  return (
    <ul className={className}>
      {navSections.map(({ id, navLabel }) => (
        <li key={id}>
          <a
            href={`/#${id}`}
            className={linkClassName}
            aria-current={id === activeId ? "location" : undefined}
            onClick={onSelect}
          >
            <span>{navLabel}</span>
          </a>
        </li>
      ))}
      <li>
        <a
          href={portfolio.resumeUrl}
          className={linkClassName}
          target="_blank"
          rel="noopener"
          onClick={onSelect}
        >
          <span>Résumé</span>
          <Arrow direction="up-right" />
          <span className="visually-hidden">(PDF, opens in a new tab)</span>
        </a>
      </li>
    </ul>
  );
}
