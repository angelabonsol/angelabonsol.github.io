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
  /** 0 at rest, 1 at full speed. */
  const speedRef = useRef(0);
  const reducedMotion = usePrefersReducedMotion();
  const spinning = playing && !reducedMotion;

  useEffect(() => {
    const animation = ref.current?.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
      { duration: REVOLUTION_MS, iterations: Infinity },
    );
    if (!animation) return;
    animation.pause();
    animationRef.current = animation;
    speedRef.current = 0;
    return () => animation.cancel();
  }, [ref]);

  useEffect(() => {
    const animation = animationRef.current;
    const target = spinning ? 1 : 0;
    if (!animation || speedRef.current === target) return;

    // While the speed changes, the record is moved by hand. Changing `playbackRate` on every
    // frame would keep restarting the animation, and it would stand still until the end.
    let position = Number(animation.currentTime ?? 0);
    animation.pause();
    animation.currentTime = position;

    let previous = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const elapsed = Math.max(0, now - previous);
      previous = now;
      const change = elapsed / SPIN_RAMP_MS;
      speedRef.current = spinning
        ? Math.min(1, speedRef.current + change)
        : Math.max(0, speedRef.current - change);
      position += elapsed * speedRef.current;
      animation.currentTime = position;

      if (speedRef.current !== target) frame = requestAnimationFrame(step);
      else if (spinning) animation.play();
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spinning]);
}
