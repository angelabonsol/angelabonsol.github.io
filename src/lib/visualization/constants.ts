/** An even k gives a rose curve 2k petals. */
export const ROSE_K = 4;

/** Petal tips never pass this share of the display's half-width. */
export const MAX_RADIUS = 0.95;

/**
 * The usual range of each reading, measured from the decks and pads. It is stretched to 0..1,
 * because raw readings use only a small part of their scale.
 */
export const SIGNAL_RANGES = {
  bass: [0.1, 0.75],
  mid: [0.08, 0.5],
  treble: [0.02, 0.34],
  amplitude: [0.002, 0.14],
} as const;

/** Seconds to cover about 63% of a change. Rising is quicker, so hits feel immediate. */
export const RESPONSE = {
  bass: { rise: 0.04, fall: 0.26 },
  mid: { rise: 0.1, fall: 0.35 },
  treble: { rise: 0.03, fall: 0.16 },
  level: { rise: 0.05, fall: 0.35 },
  average: { rise: 0.35, fall: 0.35 },
  transient: { rise: 0.015, fall: 0.14 },
  spin: 0.8,
  brightness: 0.4,
  balance: 0.18,
} as const;

/** One petal every eight beats at 96 BPM, in radians per second. */
export const SPIN_SPEED = Math.PI / 4 / 5;

/** Levels of detail. Slow devices step down; `steps` is the number of points in a curve. */
export const QUALITY = [
  { layers: 20, steps: 192 },
  { layers: 16, steps: 192 },
  { layers: 12, steps: 160 },
] as const;
/** Average milliseconds per frame that count as slow: under about 28 frames per second. */
export const SLOW_FRAME_MS = 36;

export const MAX_PIXEL_RATIO = 2;
