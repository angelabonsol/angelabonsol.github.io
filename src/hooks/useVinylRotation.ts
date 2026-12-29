"use client";

import { type RefObject, useCallback, useEffect, useRef } from "react";
import { SPIN_RAMP_MS, SPIN_RELEASE_MS } from "@/lib/mixer/constants";
import { approach, REVOLUTION_SECONDS } from "@/lib/mixer/vinylPhysics";
import { useReducedMotion } from "./useReducedMotion";

const RECORD_TURN_MS = REVOLUTION_SECONDS * 1000;

/**
 * Pauses and returns the position. Firefox pauses a moment late, which would make a record skip
 * ahead when it is grabbed. Setting the position makes the pause take effect at once.
 */
function pauseNow(animation: Animation): number {
  const position = Number(animation.currentTime ?? 0);
  animation.pause();
  animation.currentTime = position;
  return position;
}

/**
 * Turns an element like a record: by itself while playing, or by hand.
 *
 * The Web Animations API holds the angle, so turning never re-renders React. Its `currentTime`
 * is the record's position, where one turn is `turnMs`: 1.8 seconds for a real record.
 */
export function useVinylRotation(
  ref: RefObject<HTMLElement | null>,
  playing: boolean,
  turnMs = RECORD_TURN_MS,
) {
  const animationRef = useRef<Animation | null>(null);
  /** Relative to normal: 0 at rest, 1 while playing, negative when flicked backward. */
  const speedRef = useRef(0);
  const targetRef = useRef(0);
  const heldRef = useRef(false);
  const frameRef = useRef(0);
  const reducedMotion = useReducedMotion();
  const target = playing && !reducedMotion ? 1 : 0;

  const wrapTurn = useCallback((ms: number) => ((ms % turnMs) + turnMs) % turnMs, [turnMs]);

  /** Changes speed gradually, by `change` per millisecond, until it reaches the target. */
  const settle = useCallback((change: number) => {
    const animation = animationRef.current;
    if (!animation) return;
    cancelAnimationFrame(frameRef.current);

    // While the speed changes, the record is moved by hand. Changing `playbackRate` on every
    // frame would keep restarting the animation, and it would stand still until the end.
    let position = pauseNow(animation);
    let previous = performance.now();

    const step = (now: number) => {
      const elapsed = Math.max(0, now - previous);
      previous = now;
      speedRef.current = approach(speedRef.current, targetRef.current, change * elapsed);
      position = wrapTurn(position + elapsed * speedRef.current);
      animation.currentTime = position;
      if (speedRef.current !== targetRef.current) frameRef.current = requestAnimationFrame(step);
      else if (targetRef.current === 1) animation.play();
    };
    frameRef.current = requestAnimationFrame(step);
  }, [wrapTurn]);

  useEffect(() => {
    const animation = ref.current?.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
      { duration: turnMs, iterations: Infinity },
    );
    if (!animation) return;
    animation.pause();
    animationRef.current = animation;
    speedRef.current = 0;
    return () => {
      cancelAnimationFrame(frameRef.current);
      animation.cancel();
      animationRef.current = null;
    };
  }, [ref, turnMs]);

  useEffect(() => {
    targetRef.current = target;
    // A held record stays under the hand, and picks this up when it is let go.
    if (!heldRef.current && speedRef.current !== target) settle(1 / SPIN_RAMP_MS);
  }, [target, settle]);

  const hold = useCallback(() => {
    heldRef.current = true;
    speedRef.current = 0;
    cancelAnimationFrame(frameRef.current);
    if (animationRef.current) pauseNow(animationRef.current);
  }, []);

  /** Radians, clockwise. */
  const turnBy = useCallback((angle: number) => {
    const animation = animationRef.current;
    if (!animation) return;
    const position = Number(animation.currentTime ?? 0);
    animation.currentTime = wrapTurn(position + (angle / (2 * Math.PI)) * turnMs);
  }, [turnMs, wrapTurn]);

  /** `speed` is how fast the hand was moving, relative to normal. */
  const letGo = useCallback(
    (speed: number) => {
      heldRef.current = false;
      speedRef.current = reducedMotion ? 0 : speed;
      const distance = Math.abs(targetRef.current - speedRef.current);
      if (distance > 0) settle(distance / SPIN_RELEASE_MS);
      else if (targetRef.current === 1) animationRef.current?.play();
    },
    [reducedMotion, settle],
  );

  return { hold, turnBy, letGo };
}
