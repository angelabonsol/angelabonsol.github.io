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

export const INITIAL_MIXER_STATE: MixerState = {
  decks: { a: { status: "stopped", volume: 0.8 }, b: { status: "stopped", volume: 0.8 } },
  crossfade: 0.5,
  soundOn: false,
  problem: null,
};

/** One turn at 33⅓ rpm. */
export const REVOLUTION_MS = 1800;
/** Time for a record to reach full speed, or to stop. */
export const SPIN_RAMP_MS = 700;

/** Pointer travel, in pixels, that takes a knob from minimum to maximum. */
export const KNOB_TRAVEL_PX = 160;

/** An even k gives a rose curve 2k petals. */
export const ROSE_K = 4;
export const FLOWER_LAYERS = 18;
