"use client";

import { type RefObject, useEffect, useSyncExternalStore } from "react";
import { audioEngine } from "@/lib/audio/AudioEngine";
import { INITIAL_MIXER_STATE } from "@/lib/mixer/constants";

/** Connects the console to the audio engine, which owns all of its state. */
export function useMixerControls(consoleRef: RefObject<HTMLElement | null>) {
  const state = useSyncExternalStore(
    audioEngine.subscribe,
    audioEngine.getState,
    () => INITIAL_MIXER_STATE,
  );

  useEffect(() => () => audioEngine.release(), []);

  // Sounds are created as the console comes near, so the page loads without waiting for them
  // and the first press still responds quickly.
  useEffect(() => {
    if (!consoleRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        void audioEngine.prepare();
      },
      { rootMargin: "200px" },
    );
    observer.observe(consoleRef.current);
    return () => observer.disconnect();
  }, [consoleRef]);

  return { state, engine: audioEngine };
}
