export type DeckId = "a" | "b";

export interface DeckInfo {
  id: DeckId;
  name: string;
  track: string;
  /** What each pad plays, for its accessible name. */
  pads: readonly string[];
}

/** `loading` covers starting audio and preparing the loop. Nothing is audible yet. */
export type PlaybackStatus = "stopped" | "loading" | "playing";

export interface DeckState {
  status: PlaybackStatus;
  /** Knob position, 0 (silent) to 1 (full). */
  volume: number;
}

export interface MixerState {
  decks: Record<DeckId, DeckState>;
  /** 0 is all Deck A, 1 is all Deck B. */
  crossfade: number;
  /** Master mute. Separate from whether a deck is playing. */
  soundOn: boolean;
  /** Set when audio could not start, or the device stopped it. */
  problem: "failed" | "interrupted" | null;
}
