export type DeckId = "a" | "b";

export interface DeckInfo {
  id: DeckId;
  name: string;
  track: string;
}

export interface DeckState {
  playing: boolean;
  /** 0 (silent) to 1 (full). */
  volume: number;
}

export interface MixerState {
  decks: Record<DeckId, DeckState>;
  /** 0 is all Deck A, 1 is all Deck B. */
  crossfade: number;
  /** Master mute. Separate from whether a deck is playing. */
  soundOn: boolean;
}

/**
 * What the controls need from audio. The interface works without one; the Web Audio
 * engine will implement this and be passed to `useMixerControls`.
 */
export interface MixerEngine {
  setPlaying(deck: DeckId, playing: boolean): void;
  setVolume(deck: DeckId, volume: number): void;
  setCrossfade(position: number): void;
  setSoundOn(on: boolean): void;
  /** `pad` is 0 to 3, giving eight independent samples across both decks. */
  triggerPad(deck: DeckId, pad: number): void;
}
