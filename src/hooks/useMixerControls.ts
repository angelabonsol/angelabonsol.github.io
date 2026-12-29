"use client";

import { useState } from "react";
import { INITIAL_MIXER_STATE } from "@/lib/mixer/constants";
import { clamp } from "@/lib/mixer/math";
import type { DeckId, DeckState, MixerEngine } from "@/types/mixer";

/** The single owner of the console's state. Each action also informs the engine, if any. */
export function useMixerControls(engine?: MixerEngine) {
  const [state, setState] = useState(INITIAL_MIXER_STATE);

  const updateDeck = (id: DeckId, change: Partial<DeckState>) =>
    setState((current) => ({
      ...current,
      decks: { ...current.decks, [id]: { ...current.decks[id], ...change } },
    }));

  return {
    state,
    togglePlaying(id: DeckId) {
      const playing = !state.decks[id].playing;
      updateDeck(id, { playing });
      engine?.setPlaying(id, playing);
    },
    setVolume(id: DeckId, value: number) {
      const volume = clamp(value);
      updateDeck(id, { volume });
      engine?.setVolume(id, volume);
    },
    setCrossfade(value: number) {
      const crossfade = clamp(value);
      setState((current) => ({ ...current, crossfade }));
      engine?.setCrossfade(crossfade);
    },
    toggleSound() {
      const soundOn = !state.soundOn;
      setState((current) => ({ ...current, soundOn }));
      engine?.setSoundOn(soundOn);
    },
    triggerPad(id: DeckId, pad: number) {
      engine?.triggerPad(id, pad);
    },
  };
}
