/** 33⅓ rpm is 1.8 seconds per turn. */
export const REVOLUTION_SECONDS = 1.8;
/** RPM × 2π ÷ 60, about 3.49 radians per second. */
export const NORMAL_SPEED = (2 * Math.PI) / REVOLUTION_SECONDS;

/**
 * Direction of a point from the center, in radians. Screen y runs downward, so the angle grows
 * clockwise, which is also the way a record plays.
 */
export function pointerAngle(x: number, y: number, centerX: number, centerY: number): number {
  return Math.atan2(y - centerY, x - centerX);
}

/**
 * The turn from one angle to another, always the short way round. Angles jump from π to −π at
 * the left of the circle; without this, crossing it would look like a full turn backward.
 */
export function angleDifference(from: number, to: number): number {
  const turn = (to - from) % (2 * Math.PI);
  if (turn > Math.PI) return turn - 2 * Math.PI;
  if (turn <= -Math.PI) return turn + 2 * Math.PI;
  return turn;
}

/** Radians per second. Zero when no time has passed. */
export function angularVelocity(turn: number, seconds: number): number {
  return seconds > 0 ? turn / seconds : 0;
}

/** Seconds of sound that pass under the needle when the record turns by an angle. */
export function playbackOffset(turn: number): number {
  return turn / NORMAL_SPEED;
}

/** Steps toward a target without passing it. */
export function approach(current: number, target: number, step: number): number {
  return current < target ? Math.min(target, current + step) : Math.max(target, current - step);
}
