export interface Point {
  x: number;
  y: number;
}

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

/** A point on the rose curve r = a·cos(kθ), converted to x and y. */
export function rosePoint(theta: number, k: number, a = 1): Point {
  const r = a * Math.cos(k * theta);
  return { x: r * Math.cos(theta), y: r * Math.sin(theta) };
}

/** The whole curve for an even k: θ from 0 to 2π. */
export function roseCurve(k: number, steps = 720): Point[] {
  return Array.from({ length: steps }, (_, i) => rosePoint((i / steps) * 2 * Math.PI, k));
}

export interface FlowerLayer {
  scale: number;
  /** Radians. */
  rotation: number;
  opacity: number;
  /** 0 for the innermost layer, 1 for the outermost. */
  depth: number;
}

/**
 * Nested copies of one curve, in pairs. Each pair is one size, drawn twice and turned by the
 * same amount in opposite directions, which weaves a symmetrical mesh. The turn is widest at
 * the center and slowly breathes. `energy` (0 to 1) swells the outer petals; it is 0 until
 * live audio is connected.
 */
export function flowerLayers(count: number, timeMs: number, energy = 0): FlowerLayer[] {
  const pairs = Math.ceil(count / 2);
  const spread = 0.24 + 0.05 * Math.sin(timeMs / 4200);
  const turn = timeMs / 24000;
  return Array.from({ length: count }, (_, i) => {
    const depth = pairs > 1 ? Math.floor(i / 2) / (pairs - 1) : 1;
    const direction = i % 2 === 0 ? 1 : -1;
    return {
      depth,
      scale: (0.26 + 0.56 * depth) * (1 + 0.08 * energy * depth),
      rotation: turn + direction * (0.035 + spread * (1 - depth)),
      opacity: 0.16 + 0.54 * depth ** 2,
    };
  });
}

const KNOB_SWEEP_DEG = 270;

/** 0 points to 7 o'clock, 0.5 straight up and 1 to 5 o'clock. */
export function knobAngle(value: number): number {
  return clamp(value) * KNOB_SWEEP_DEG - KNOB_SWEEP_DEG / 2;
}
