"use client";

import { useSyncExternalStore } from "react";
import { sectionIds } from "@/content/sections";
import type { SectionId } from "@/types/content";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** The last section whose top has passed a line one third of the way down the screen. */
function getActiveSection(): SectionId | null {
  const present = sectionIds.filter((id) => document.getElementById(id));
  const { scrollHeight } = document.documentElement;
  const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2;
  if (atBottom) return present.at(-1) ?? null;

  const line = window.innerHeight / 3;
  const passed = present.filter(
    (id) => document.getElementById(id)!.getBoundingClientRect().top <= line,
  );
  return passed.at(-1) ?? present[0] ?? null;
}

const getServerSnapshot = () => null;

/** React re-renders only when the returned id changes, not on every scroll event. */
export function useActiveSection(): SectionId | null {
  return useSyncExternalStore(subscribe, getActiveSection, getServerSnapshot);
}
