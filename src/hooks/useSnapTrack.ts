"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { measureTrack } from "@/lib/gallery";

const SETTLE_MS = 150;

/**
 * Reads and moves a horizontal list that scrolls and snaps natively. The browser does the
 * swiping; this only follows it. Attach `ref` to the scrolling list whose children are slides.
 */
export function useSnapTrack<T extends HTMLElement>(count: number, start = 0) {
  const ref = useRef<T>(null);
  const [view, setView] = useState({ index: start, visible: 1 });
  /** The slide movement last came to rest on, or null before any movement. */
  const [settled, setSettled] = useState<number | null>(null);
  /** Where a smooth scroll is heading, so quick presses add up. */
  const target = useRef<number | null>(null);

  const getStep = useCallback(() => {
    const first = ref.current?.children[0] as HTMLElement | undefined;
    const second = ref.current?.children[1] as HTMLElement | undefined;
    return first && second ? second.offsetLeft - first.offsetLeft : 0;
  }, []);

  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    let timer = 0;

    const measure = () => {
      const { scrollLeft, clientWidth: width } = track;
      const next = measureTrack({ scrollLeft, step: getStep(), width, count });
      setView((last) =>
        last.index === next.index && last.visible === next.visible ? last : next,
      );
      return next.index;
    };
    const onScroll = () => {
      const index = measure();
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        target.current = null;
        setSettled(index);
      }, SETTLE_MS);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      track.removeEventListener("scroll", onScroll);
    };
  }, [count, getStep]);

  const goTo = useCallback(
    (index: number, behavior: ScrollBehavior = "auto") => {
      const next = Math.min(count - 1, Math.max(0, index));
      target.current = next;
      // By default, smooth or instant is decided in CSS, which respects reduced motion.
      ref.current?.scrollTo({ left: next * getStep(), behavior });
    },
    [count, getStep],
  );

  const stepBy = useCallback(
    (amount: number) => {
      const last = count - view.visible;
      goTo(Math.min(last, Math.max(0, (target.current ?? view.index) + amount)));
    },
    [count, goTo, view],
  );

  return { ref, ...view, settled, goTo, stepBy };
}
