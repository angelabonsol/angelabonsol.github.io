"use client";

import { type RefObject, useEffect, useRef } from "react";
import { REVOLUTION_MS, SPIN_RAMP_MS } from "@/lib/mixer/constants";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Spins an element like a record, easing up to speed and back to rest.
 *
 * The Web Animations API holds the angle, so spinning never re-renders React. Its
 * `currentTime` is the record's position, which scratching and audio sync can set directly.
 */
export function usePlatterSpin(ref: RefObject<HTMLElement | null>, playing: boolean) {
  const animationRef = useRef<Animation | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const spinning = playing && !reducedMotion;

  useEffect(() => {
    const animation = ref.current?.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
      { duration: REVOLUTION_MS, iterations: Infinity },
    );
    if (!animation) return;
    animation.playbackRate = 0;
    animation.pause();
    animationRef.current = animation;
    return () => animation.cancel();
  }, [ref]);

  useEffect(() => {
    const animation = animationRef.current;
    const target = spinning ? 1 : 0;
    if (!animation || animation.playbackRate === target) return;

    const from = animation.playbackRate;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, now - start) / SPIN_RAMP_MS);
      animation.playbackRate = from + (target - from) * progress;
      if (progress < 1) frame = requestAnimationFrame(step);
      else if (!spinning) animation.pause();
    };
    animation.play();
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spinning]);
}
