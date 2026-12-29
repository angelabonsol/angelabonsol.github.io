/** Keeps cos² + sin² = 1, so the combined power stays constant across the fader. */
export function equalPowerGains(position: number): { a: number; b: number } {
  const x = Math.min(1, Math.max(0, position));
  return { a: Math.cos((x * Math.PI) / 2), b: Math.sin((x * Math.PI) / 2) };
}

/**
 * Hearing is roughly logarithmic, so a linear gain bunches all the change at the bottom of
 * a knob. Squaring makes the turn sound even: half way is -12 dB, about half as loud.
 */
export function volumeToGain(volume: number): number {
  return Math.min(1, Math.max(0, volume)) ** 2;
}

/** Wraps elapsed time into a loop. Also correct for negative times. */
export function loopPosition(elapsed: number, loopSeconds: number): number {
  return ((elapsed % loopSeconds) + loopSeconds) % loopSeconds;
}

/** Note 69 is A4, 440 Hz. Each semitone multiplies the frequency by the 12th root of 2. */
export function midiToFrequency(note: number): number {
  return 440 * 2 ** ((note - 69) / 12);
}

/**
 * The first and last FFT bins inside a frequency range. Bins are sampleRate / fftSize apart,
 * and none lies above half the sample rate (the Nyquist frequency).
 */
export function frequencyBins(
  lowHz: number,
  highHz: number,
  sampleRate: number,
  fftSize: number,
): { first: number; last: number } {
  const binHz = sampleRate / fftSize;
  const highest = fftSize / 2 - 1;
  const first = Math.min(highest, Math.max(0, Math.ceil(lowHz / binHz)));
  const last = Math.min(highest, Math.max(first, Math.floor(highHz / binHz)));
  return { first, last };
}

/** Average of byte frequency data between two bins, from 0 to 1. */
export function bandEnergy(
  data: Uint8Array,
  { first, last }: { first: number; last: number },
): number {
  let total = 0;
  for (let i = first; i <= last; i++) total += data[i] ?? 0;
  return total / (last - first + 1) / 255;
}

/** Root mean square of a waveform: its overall level. */
export function rootMeanSquare(samples: Float32Array): number {
  let total = 0;
  for (const sample of samples) total += sample * sample;
  return samples.length ? Math.sqrt(total / samples.length) : 0;
}
