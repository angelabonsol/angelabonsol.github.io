export interface Point {
  x: number;
  y: number;
}

export function polarToCartesian(r: number, theta: number, centerX = 0, centerY = 0): Point {
  return { x: centerX + r * Math.cos(theta), y: centerY + r * Math.sin(theta) };
}

/** The rose curve, r = a·cos(kθ). A negative r points the opposite way. */
export function roseRadius(theta: number, k: number, a = 1): number {
  return a * Math.cos(k * theta);
}

/** An odd k traces every petal twice, so it shows k petals. An even k shows 2k. */
export function petalCount(k: number): number {
  return k % 2 === 0 ? 2 * k : k;
}

/** Evenly spaced points for θ from 0 to 2π. */
export function rosePoints(k: number, steps = 720): Point[] {
  return Array.from({ length: steps }, (_, i) => {
    const theta = (i / steps) * 2 * Math.PI;
    return polarToCartesian(roseRadius(theta, k), theta);
  });
}

/**
 * Adds a little cos(3kθ) to a rose. `c` is cos(kθ), and cos(3kθ) = 4c³ − 3c, so the sum is c
 * times something that stays positive while `harmonic` is between −1 and 1/3. It is therefore
 * zero exactly where the plain rose is, and the petal count cannot change. A positive amount
 * makes petals slimmer and a negative one makes them fuller. Tips stay at ±1.
 */
export function shapePetal(c: number, harmonic: number): number {
  return (c + harmonic * (4 * c * c * c - 3 * c)) / (1 + harmonic);
}

/** Sideways shift of a point on a petal, `reach` being 0 at its base and 1 at its tip. */
export function petalLean(reach: number, bow: number, twist: number): number {
  return 4 * reach * (1 - reach) * bow + reach * twist;
}
