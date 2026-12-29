"use client";

import { type RefObject, useEffect, useSyncExternalStore } from "react";
import { audioEngine } from "@/lib/audio/AudioEngine";
import { INITIAL_MIXER_STATE } from "@/lib/mixer/constants";
import { whenIdle } from "@/lib/whenIdle";

/** Connects the console to the audio engine, which owns all of its state. */
export function useMixerControls(consoleRef: RefObject<HTMLElement | null>) {
  const state = useSyncExternalStore(
    audioEngine.subscribe,
    audioEngine.getState,
    () => INITIAL_MIXER_STATE,
  );

  useEffect(() => () => audioEngine.release(), []);

  // Sounds are created once the page has loaded and the console is near, so they never delay
  // the page, and the first press still responds quickly.
  useEffect(() => {
    if (!consoleRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        whenIdle(() => void audioEngine.prepare());
      },
      { rootMargin: "200px" },
    );
    observer.observe(consoleRef.current);
    return () => observer.disconnect();
  }, [consoleRef]);

  return { state, engine: audioEngine };
}

const isAnyDeckPlaying = () =>
  Object.values(audioEngine.getState().decks).some(({ status }) => status === "playing");

/** Whether music is playing. Re-renders only when that changes, not when a control moves. */
export function useIsPlaying(): boolean {
  return useSyncExternalStore(audioEngine.subscribe, isAnyDeckPlaying, () => false);
}
