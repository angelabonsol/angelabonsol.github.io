"use client";

import type { MouseEvent, ReactNode } from "react";

interface JumpLinkProps {
  /** An anchor on the homepage, such as "/#music". "/#home" goes to the very top. */
  href: string;
  className?: string;
  "aria-label"?: string;
  /** Runs before the page moves. */
  onJump?: () => void;
  children: ReactNode;
}

/**
 * A link to another part of the page that also moves keyboard focus to that part's heading. It
 * is still an ordinary link, so it works before the script loads and in a new tab.
 */
export function JumpLink({ href, onJump, children, ...rest }: JumpLinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById(href.split("#")[1] ?? "");
    if (!section) return;
    event.preventDefault();
    onJump?.();
    const heading = section.querySelector<HTMLElement>("h1, h2");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
    window.history.pushState(null, "", `#${section.id}`);
    // Smooth or instant is decided in CSS, which respects reduced motion.
    if (section.id === "home") window.scrollTo({ top: 0 });
    else section.scrollIntoView();
  };
  return (
    <a href={href} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}
