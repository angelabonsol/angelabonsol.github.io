import { BPM } from "@/lib/mixer/constants";

export const SECONDS_PER_BEAT = 60 / BPM;
export const BEATS_PER_BAR = 4;
export const LOOP_BARS = 8;
/** 20 seconds at 96 BPM. Every loop must last exactly this long. */
export const LOOP_SECONDS = LOOP_BARS * BEATS_PER_BAR * SECONDS_PER_BEAT;

/** Rate for rendered sounds. The browser converts it to the device's own rate. */
export const SAMPLE_RATE = 44100;

/** Just enough notice for a start to land on an exact sample. */
export const START_DELAY = 0.02;
export const FADE_IN = 0.006;
export const FADE_OUT = 0.03;
/** Time constants for swapping a deck between its own playback and the hand. */
export const GRAB_SMOOTHING = 0.004;
export const RELEASE_SMOOTHING = 0.035;
/** Time constant for knob, crossfader and mute changes. */
export const SMOOTHING = 0.015;
/** How long a browser may take to allow audio before it counts as a failure. */
export const RESUME_TIMEOUT_MS = 3000;

/** Conservative on purpose: the page should never be startlingly loud. */
export const MASTER_VOLUME = 0.6;
export const PAD_VOLUME = 0.55;
export const MAX_PAD_VOICES = 12;
/** Repeats of one pad that may overlap. */
export const MAX_VOICES_PER_PAD = 3;
