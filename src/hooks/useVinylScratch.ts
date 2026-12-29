"use client";

import {
  type PointerEvent,
  type RefObject,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { audioEngine } from "@/lib/audio/AudioEngine";
import { HAND_SPEED, MAX_FLICK_SPEED, SPINDLE_ZONE } from "@/lib/mixer/constants";
import { clamp } from "@/lib/mixer/math";
import {
  angleDifference,
  angularVelocity,
  NORMAL_SPEED,
  playbackOffset,
  pointerAngle,
} from "@/lib/mixer/vinylPhysics";
import { smooth } from "@/lib/visualization/audioMapping";
import type { DeckId, RecordHandle } from "@/types/mixer";
import type { useVinylRotation } from "./useVinylRotation";

interface Gesture {
  /** Null when a key or button is turning the record. */
  pointerId: number | null;
  /** Null until the pointer is far enough from the center to have a steady angle. */
  angle: number | null;
  /** Total turn since the grab, in radians. */
  turn: number;
  /** Radians per second, smoothed. */
  velocity: number;
  time: number;
  frame: number;
  /** Removes the listeners that end the gesture. */
  listeners: AbortController;
}

/** A hand that has not moved for this long is holding the record still. */
const STILL_MS = 80;
const NUDGE_MS = 350;

/** Lets a pointer, a key or a button take hold of a record and move its sound. */
export function useVinylScratch(
  deck: DeckId,
  surfaceRef: RefObject<HTMLElement | null>,
  { hold, turnBy, letGo }: ReturnType<typeof useVinylRotation>,
  handleRef?: RefObject<RecordHandle | null>,
) {
  const gestureRef = useRef<Gesture | null>(null);
  const [grabbed, setGrabbed] = useState(false);

  /** Every way a gesture can finish leads here. Calling it again does nothing. */
  const end = useCallback(() => {
    const gesture = gestureRef.current;
    if (!gesture) return;
    gestureRef.current = null;
    gesture.listeners.abort();
    cancelAnimationFrame(gesture.frame);
    const surface = surfaceRef.current;
    if (gesture.pointerId !== null && surface?.hasPointerCapture(gesture.pointerId)) {
      surface.releasePointerCapture(gesture.pointerId);
    }
    const isStill = performance.now() - gesture.time > STILL_MS;
    const speed = isStill ? 0 : gesture.velocity / NORMAL_SPEED;
    audioEngine.releaseRecord(deck);
    letGo(clamp(speed, -MAX_FLICK_SPEED, MAX_FLICK_SPEED));
    setGrabbed(false);
  }, [deck, letGo, surfaceRef]);

  const begin = useCallback(
    (pointerId: number | null): Gesture => {
      const listeners = new AbortController();
      const { signal } = listeners;
      window.addEventListener("blur", end, { signal });
      window.addEventListener("orientationchange", end, { signal });
      document.addEventListener("visibilitychange", end, { signal });
      const time = performance.now();
      const gesture = { pointerId, angle: null, turn: 0, velocity: 0, time, frame: 0, listeners };
      gestureRef.current = gesture;
      hold();
      audioEngine.grabRecord(deck);
      setGrabbed(true);
      return gesture;
    },
    [deck, end, hold],
  );

  const move = useCallback(
    (gesture: Gesture, angle: number, now: number) => {
      const seconds = (now - gesture.time) / 1000;
      if (seconds > 0) {
        gesture.velocity = smooth(gesture.velocity, angularVelocity(angle, seconds), seconds, 0.025);
        gesture.time = now;
      }
      if (angle === 0) return;
      gesture.turn += angle;
      turnBy(angle);
      audioEngine.moveRecord(deck, playbackOffset(gesture.turn));
    },
    [deck, turnBy],
  );

  // Leaving the page must not leave a record held.
  useEffect(() => end, [end]);

  /** The pointer's angle, or null near the spindle, where a tiny movement is a huge turn. */
  const readAngle = (event: PointerEvent<HTMLElement>): number | null => {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    event.currentTarget.style.setProperty("--hand-x", `${x}px`);
    event.currentTarget.style.setProperty("--hand-y", `${y}px`);
    const distance = Math.hypot(x - width / 2, y - height / 2);
    if (distance < (width / 2) * SPINDLE_ZONE) return null;
    return pointerAngle(x, y, width / 2, height / 2);
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || gestureRef.current) return;
    // Stops text selection.
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    begin(event.pointerId).angle = readAngle(event);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    const angle = readAngle(event);
    const turn = angle === null || gesture.angle === null ? 0 : angleDifference(gesture.angle, angle);
    gesture.angle = angle;
    move(gesture, turn, performance.now());
  };

  const onPointerEnd = (event: PointerEvent<HTMLElement>) => {
    if (gestureRef.current?.pointerId === event.pointerId) end();
  };

  /** Turns the record steadily without a pointer, until released. */
  const spin = useCallback(
    (direction: 1 | -1) => {
      if (gestureRef.current) return;
      const gesture = begin(null);
      const step = (now: number) => {
        const seconds = Math.max(0, now - gesture.time) / 1000;
        move(gesture, direction * HAND_SPEED * NORMAL_SPEED * seconds, Math.max(now, gesture.time));
        gesture.frame = requestAnimationFrame(step);
      };
      gesture.frame = requestAnimationFrame(step);
    },
    [begin, move],
  );

  useImperativeHandle(
    handleRef,
    () => ({
      spin,
      release: () => {
        if (gestureRef.current?.pointerId === null) end();
      },
      nudge: (direction) => {
        spin(direction);
        const gesture = gestureRef.current;
        window.setTimeout(() => {
          if (gestureRef.current === gesture && gesture?.pointerId === null) end();
        }, NUDGE_MS);
      },
    }),
    [end, spin],
  );

  return {
    grabbed,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
      onLostPointerCapture: onPointerEnd,
    },
  };
}
