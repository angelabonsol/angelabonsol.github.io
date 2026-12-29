import type { MixerState } from "@/types/mixer";
import type { Flower, FlowerLayer, MixerSnapshot } from "@/types/visualization";
import { equalPowerGains, volumeToGain } from "../audio/math.ts";
import { RESPONSE, SIGNAL_RANGES, SPIN_SPEED } from "./constants.ts";

/** Stretches a range to 0..1 and clamps anything outside it. */
export function normalize(value: number, [low, high]: readonly [number, number]): number {
  return Math.min(1, Math.max(0, (value - low) / (high - low)));
}

/**
 * Moves toward a target by a share that depends on the time passed, so the result is the same
 * at 30, 60 or 120 frames per second.
 */
export function smooth(current: number, target: number, seconds: number, response: number) {
  return target + (current - target) * Math.exp(-seconds / response);
}

function follow(
  current: number,
  target: number,
  seconds: number,
  { rise, fall }: { rise: number; fall: number },
): number {
  return smooth(current, target, seconds, target > current ? rise : fall);
}

/** 1 on every beat, fading before the next. */
export function beatPulse(beat: number): number {
  return Math.exp(-5 * (beat - Math.floor(beat)));
}

/**
 * Which deck is being heard, from the power each one sends to the mix. With nothing playing
 * it is simply the crossfader.
 */
export function deckBalance({ decks, crossfade }: MixerState): number {
  const fader = equalPowerGains(crossfade);
  const power = (id: "a" | "b") =>
    decks[id].status === "playing" ? (fader[id] * volumeToGain(decks[id].volume)) ** 2 : 0;
  const a = power("a");
  const b = power("b");
  return a + b > 1e-6 ? b / (a + b) : crossfade;
}

const RESTING_BRIGHTNESS = 0.8;
const MUTED_BRIGHTNESS = 0.4;

export function createFlower(balance: number): Flower {
  return {
    bass: 0,
    mid: 0,
    treble: 0,
    level: 0,
    average: 0,
    transient: 0,
    beat: 0,
    ripplePosition: 2,
    rippleStrength: 0,
    rotation: 0,
    spin: 0,
    brightness: RESTING_BRIGHTNESS,
    balance,
    time: 0,
  };
}

function targetBrightness({ beat, soundOn }: MixerSnapshot, level: number): number {
  // Muted means decks are running but cannot be heard. Before anything plays, Sound is also
  // off, and the flower should look its best.
  if (beat !== null && !soundOn) return MUTED_BRIGHTNESS;
  return RESTING_BRIGHTNESS + (1 - RESTING_BRIGHTNESS) * level;
}

/** Advances the flower by `seconds`, following the music. */
export function updateFlower(flower: Flower, mixer: MixerSnapshot, seconds: number): void {
  const { levels } = mixer;
  const read = (name: "bass" | "mid" | "treble") =>
    levels ? normalize(levels[name], SIGNAL_RANGES[name]) : 0;
  flower.bass = follow(flower.bass, read("bass"), seconds, RESPONSE.bass);
  flower.mid = follow(flower.mid, read("mid"), seconds, RESPONSE.mid);
  flower.treble = follow(flower.treble, read("treble"), seconds, RESPONSE.treble);

  // The square root lifts quiet sounds, as the ear does.
  const loudness = levels ? Math.sqrt(normalize(levels.amplitude, SIGNAL_RANGES.amplitude)) : 0;
  flower.level = follow(flower.level, loudness, seconds, RESPONSE.level);
  flower.average = follow(flower.average, loudness, seconds, RESPONSE.average);
  const rise = Math.min(1, Math.max(0, (loudness - flower.average) * 1.8));
  flower.transient = follow(flower.transient, rise, seconds, RESPONSE.transient);

  // The clock says where the beat is, and the music says whether there is one to show.
  flower.beat = mixer.beat === null ? 0 : beatPulse(mixer.beat) * flower.level;

  flower.ripplePosition += seconds * 1.9;
  const previousHasPassed = flower.ripplePosition > 0.55;
  if (flower.transient > 0.28 && previousHasPassed) {
    flower.ripplePosition = 0;
    flower.rippleStrength = flower.transient;
  }

  const isPlaying = mixer.beat !== null;
  const spin = !isPlaying ? 0 : mixer.soundOn ? SPIN_SPEED * (1 + 0.6 * flower.beat) : SPIN_SPEED / 5;
  flower.spin = smooth(flower.spin, spin, seconds, RESPONSE.spin);
  flower.rotation = (flower.rotation + flower.spin * seconds) % (2 * Math.PI);

  flower.brightness = smooth(
    flower.brightness,
    targetBrightness(mixer, flower.level),
    seconds,
    RESPONSE.brightness,
  );
  flower.balance = smooth(flower.balance, mixer.balance, seconds, RESPONSE.balance);
  flower.time += seconds;
}

/** For reduced motion: color and brightness follow the mixer, and the shape never moves. */
export function settleFlower(flower: Flower, mixer: MixerSnapshot): void {
  Object.assign(flower, createFlower(mixer.balance));
  flower.brightness = targetBrightness(mixer, 0);
}

/** How far the petals open, 0 to 1. Mostly bass, helped by the beat and sudden sounds. */
export function bloom({ bass, beat, transient }: Flower): number {
  return Math.min(1, 0.6 * bass + 0.25 * beat + 0.3 * transient);
}

/**
 * Describes one curve and writes it to `layer`. Curves come in pairs of one size that bow and
 * turn in opposite directions, which weaves them into a symmetrical mesh. The largest pairs
 * meet at their tips; if they did not, eight petals would look like sixteen.
 */
export function shapeLayer(flower: Flower, index: number, count: number, layer: FlowerLayer): void {
  const pairs = Math.ceil(count / 2);
  const depth = pairs > 1 ? Math.floor(index / 2) / (pairs - 1) : 1;
  const direction = index % 2 === 0 ? 1 : -1;
  const breath = Math.sin(flower.time * 0.9);
  const distance = (depth - flower.ripplePosition) / 0.2;
  const ripple = flower.rippleStrength * Math.exp(-distance * distance);

  layer.depth = depth;
  layer.scale =
    (0.3 + 0.48 * depth) *
    (1 + 0.12 * bloom(flower)) *
    (1 + 0.07 * ripple) *
    (1 + 0.01 * breath);
  const separation = 0.2 + 0.014 * breath + 0.12 * flower.mid;
  layer.rotation = flower.rotation + direction * (0.012 + separation * (1 - depth));
  layer.bow = direction * (0.075 + 0.12 * flower.mid);
  layer.twist = 0.22 * flower.mid;
  layer.harmonic = -0.05 + 0.08 * flower.mid;
  layer.opacity =
    Math.min(1, 0.16 + 0.5 * depth * depth + 0.12 * flower.treble + 0.12 * ripple) *
    flower.brightness;
}
