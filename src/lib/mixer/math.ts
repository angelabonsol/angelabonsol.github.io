export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

const KNOB_SWEEP_DEG = 270;

/** 0 points to 7 o'clock, 0.5 straight up and 1 to 5 o'clock. */
export function knobAngle(value: number): number {
  return clamp(value) * KNOB_SWEEP_DEG - KNOB_SWEEP_DEG / 2;
}
