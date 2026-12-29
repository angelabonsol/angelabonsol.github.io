import type { DeckInfo, MixerState } from "@/types/mixer";

export const BPM = 96;

export const DECK_A: DeckInfo = {
  id: "a",
  name: "Deck A",
  track: "Pop drums",
  pads: ["kick", "clap", "hi-hat", "percussion"],
};
export const DECK_B: DeckInfo = {
  id: "b",
  name: "Deck B",
  track: "R&B bass",
  pads: ["piano chord", "synth pluck", "bell", "sweep"],
};

export const DEFAULT_VOLUME = 0.8;
export const DEFAULT_CROSSFADE = 0.5;

export const INITIAL_MIXER_STATE: MixerState = {
  decks: {
    a: { status: "stopped", volume: DEFAULT_VOLUME },
    b: { status: "stopped", volume: DEFAULT_VOLUME },
  },
  crossfade: DEFAULT_CROSSFADE,
  soundOn: false,
  problem: null,
};

/** Time for a record to reach full speed, or to stop. */
export const SPIN_RAMP_MS = 700;
/** Time for a record to get back to speed after a hand lets go. */
export const SPIN_RELEASE_MS = 250;
/** Fastest a released record may start from, relative to normal speed. */
export const MAX_FLICK_SPEED = 4;
/** Share of the record's radius, around the spindle, where turning is ignored. */
export const SPINDLE_ZONE = 0.14;
/** Speed at which keys and buttons turn a record, relative to normal. */
export const HAND_SPEED = 1.6;

/** Pointer travel, in pixels, that takes a knob from minimum to maximum. */
export const KNOB_TRAVEL_PX = 160;
