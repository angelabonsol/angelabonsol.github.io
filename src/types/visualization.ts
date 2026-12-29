import type { SignalLevels } from "@/lib/audio/AudioAnalyser";

/** Red, green and blue from 0 to 255. */
export type Rgb = readonly [number, number, number];

/** What the mixer is doing at one moment. */
export interface MixerSnapshot {
  /** Null when no audio is running. */
  levels: SignalLevels | null;
  /** Position in the loop counted in beats, or null when both decks are paused. */
  beat: number | null;
  soundOn: boolean;
  /** Balance between the decks: 0 is all Deck A, 1 is all Deck B. */
  balance: number;
}

/** Everything that decides how the flower looks. One object, updated in place every frame. */
export interface Flower {
  /** Smoothed signal, each 0 to 1. */
  bass: number;
  mid: number;
  treble: number;
  level: number;
  /** Loudness over a longer time, which `transient` is measured against. */
  average: number;
  /** A sudden rise in loudness, 0 to 1. */
  transient: number;
  /** The scheduled beat, 0 to 1. Always 0 in silence. */
  beat: number;
  /** A wave that travels from the center (0) to the petal tips (1) and beyond. */
  ripplePosition: number;
  rippleStrength: number;
  /** Radians. */
  rotation: number;
  /** Radians per second. */
  spin: number;
  /** 0 to 1. */
  brightness: number;
  balance: number;
  /** Seconds of animation, for idle breathing and shimmer. */
  time: number;
}

/** One curve of the flower. */
export interface FlowerLayer {
  /** 0 for the innermost layer, 1 for the outermost. */
  depth: number;
  scale: number;
  rotation: number;
  /** How far the middle of a petal bows sideways, in radians. Its base and tip stay put. */
  bow: number;
  /** How far petals curl by their tips, in radians. The same for every layer. */
  twist: number;
  /** Amount of the third harmonic, which changes petal shape but never petal count. */
  harmonic: number;
  opacity: number;
}
