import { SAMPLE_RATE } from "./constants";
import { midiToFrequency } from "./math.ts";

/** A place to play instruments: a direct output, a reverb, and shared noise. */
export interface Studio {
  context: BaseAudioContext;
  dry: AudioNode;
  reverb: AudioNode;
  noise: AudioBuffer;
}

interface Hit {
  time: number;
  velocity?: number;
  /** -1 (left) to 1 (right). */
  pan?: number;
}

interface Note extends Hit {
  note: number;
  duration: number;
}

const SILENCE = 0.0001;

/** Repeatable randomness (mulberry32), so the loops sound the same on every visit. */
export function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createNoise(seconds: number, fade: (t: number) => number): AudioBuffer {
  const random = createRandom(96);
  const length = Math.round(seconds * SAMPLE_RATE);
  const buffer = new AudioBuffer({ numberOfChannels: 2, length, sampleRate: SAMPLE_RATE });
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < length; i++) data[i] = (random() * 2 - 1) * fade(i / length);
  }
  return buffer;
}

/** Shared by every studio, and created on first use because servers have no AudioBuffer. */
let shared: { noise: AudioBuffer; room: AudioBuffer } | undefined;

export function createStudio(context: BaseAudioContext, output: AudioNode): Studio {
  // Fading noise is a simple room: convolving with it smears a sound into echoes.
  shared ??= {
    noise: createNoise(1, () => 1),
    room: createNoise(2.2, (t) => (1 - t) ** 3.5),
  };
  const room = new ConvolverNode(context, { buffer: shared.room });
  const darken = new BiquadFilterNode(context, { type: "lowpass", frequency: 3800 });
  room.connect(darken).connect(output);
  return { context, dry: output, reverb: room, noise: shared.noise };
}

/** Rises to `peak`, then dies away. This shape over time is what makes a sound a "hit". */
function strike(param: AudioParam, time: number, peak: number, attack: number, decay: number) {
  param.setValueAtTime(0, time);
  param.linearRampToValueAtTime(peak, time + attack);
  param.exponentialRampToValueAtTime(SILENCE, time + attack + decay);
}

/** An output for one sound, with its pan position and share of reverb. */
function createChannel({ context, dry, reverb }: Studio, pan = 0, send = 0): AudioNode {
  const panner = new StereoPannerNode(context, { pan });
  panner.connect(dry);
  if (send > 0) panner.connect(new GainNode(context, { gain: send })).connect(reverb);
  return panner;
}

function playNoise(studio: Studio, time: number, duration: number, output: AudioNode) {
  const source = new AudioBufferSourceNode(studio.context, { buffer: studio.noise, loop: true });
  source.connect(output);
  // Different starting points stop repeated hits from sounding identical.
  source.start(time, (time * 7.3) % 1);
  source.stop(time + duration);
}

function playTone(
  context: BaseAudioContext,
  options: OscillatorOptions,
  time: number,
  duration: number,
  output: AudioNode,
) {
  const oscillator = new OscillatorNode(context, options);
  oscillator.connect(output);
  oscillator.start(time);
  oscillator.stop(time + duration);
  return oscillator;
}

export function kick(studio: Studio, { time, velocity = 1 }: Hit) {
  const { context } = studio;
  const body = new GainNode(context, { gain: 0 });
  strike(body.gain, time, velocity, 0.003, 0.62);
  body.connect(createChannel(studio));
  const tone = playTone(context, { type: "sine" }, time, 0.64, body);
  tone.frequency.setValueAtTime(155, time);
  tone.frequency.exponentialRampToValueAtTime(52, time + 0.085);

  // The soft tap of the beater, which small speakers can reproduce.
  const tap = new GainNode(context, { gain: 0 });
  strike(tap.gain, time, velocity * 0.22, 0.001, 0.02);
  const soften = new BiquadFilterNode(context, { type: "lowpass", frequency: 2600 });
  soften.connect(tap).connect(createChannel(studio));
  playNoise(studio, time, 0.03, soften);
}

export function clap(studio: Studio, { time, velocity = 1 }: Hit) {
  const filter = new BiquadFilterNode(studio.context, {
    type: "bandpass",
    frequency: 1550,
    Q: 0.75,
  });
  const level = new GainNode(studio.context, { gain: 0 });
  // Several hands never land together: two quick bursts, then the main one.
  for (const offset of [0, 0.011]) {
    level.gain.setValueAtTime(velocity * 0.6, time + offset);
    level.gain.exponentialRampToValueAtTime(velocity * 0.08, time + offset + 0.01);
  }
  level.gain.setValueAtTime(velocity * 0.75, time + 0.023);
  level.gain.exponentialRampToValueAtTime(SILENCE, time + 0.21);
  filter.connect(level).connect(createChannel(studio, 0, 0.22));
  playNoise(studio, time, 0.22, filter);
}

export function hat(studio: Studio, { time, velocity = 1, pan = 0.18 }: Hit, decay = 0.045) {
  const filter = new BiquadFilterNode(studio.context, { type: "highpass", frequency: 7800 });
  const level = new GainNode(studio.context, { gain: 0 });
  strike(level.gain, time, velocity * 0.32, 0.001, decay);
  filter.connect(level).connect(createChannel(studio, pan, 0.03));
  playNoise(studio, time, decay + 0.01, filter);
}

export function shaker(studio: Studio, { time, velocity = 1, pan = -0.35 }: Hit) {
  const filter = new BiquadFilterNode(studio.context, {
    type: "bandpass",
    frequency: 5200,
    Q: 0.9,
  });
  const level = new GainNode(studio.context, { gain: 0 });
  strike(level.gain, time, velocity * 0.2, 0.022, 0.05);
  filter.connect(level).connect(createChannel(studio, pan));
  playNoise(studio, time, 0.08, filter);
}

/** A small wooden drum. */
export function woodblock(studio: Studio, { time, velocity = 1, pan = 0.4 }: Hit, pitch = 1) {
  const level = new GainNode(studio.context, { gain: 0 });
  strike(level.gain, time, velocity * 0.4, 0.002, 0.11);
  level.connect(createChannel(studio, pan, 0.2));
  const tone = playTone(studio.context, { type: "sine" }, time, 0.13, level);
  tone.frequency.setValueAtTime(620 * pitch, time);
  tone.frequency.exponentialRampToValueAtTime(430 * pitch, time + 0.05);
}

export function bass(studio: Studio, { time, note, duration, velocity = 1 }: Note) {
  const { context } = studio;
  const frequency = midiToFrequency(note);
  const filter = new BiquadFilterNode(context, { type: "lowpass", frequency: 520, Q: 0.8 });
  const level = new GainNode(context, { gain: 0 });
  const peak = velocity * 0.4;
  level.gain.setValueAtTime(0, time);
  level.gain.linearRampToValueAtTime(peak, time + 0.014);
  level.gain.linearRampToValueAtTime(peak * 0.7, time + duration);
  level.gain.linearRampToValueAtTime(0, time + duration + 0.07);
  filter.connect(level).connect(createChannel(studio));
  playTone(context, { type: "sine", frequency }, time, duration + 0.08, filter);
  // The triangle's overtones let phones and laptops hint at the low notes.
  const edge = new GainNode(context, { gain: 0.55 });
  edge.connect(filter);
  playTone(context, { type: "triangle", frequency }, time, duration + 0.08, edge);
}

/**
 * An electric piano made with FM synthesis: one oscillator wobbles the pitch of another so
 * fast that it is heard as tone color. The wobble fades first, leaving a mellow ring.
 */
export function electricPiano(
  studio: Studio,
  { time, note, duration, velocity = 1, pan = 0 }: Note,
) {
  const { context } = studio;
  const frequency = midiToFrequency(note);
  const level = new GainNode(context, { gain: 0 });
  strike(level.gain, time, velocity * 0.2, 0.006, duration);
  level.connect(createChannel(studio, pan, 0.35));
  const end = duration + 0.02;
  const carrier = playTone(context, { type: "sine", frequency }, time, end, level);

  const wobble = new GainNode(context, { gain: 0 });
  strike(wobble.gain, time, frequency * 1.3 * velocity, 0.002, duration * 0.45);
  wobble.connect(carrier.frequency);
  playTone(context, { type: "sine", frequency }, time, end, wobble);

  const tine = new GainNode(context, { gain: 0 });
  strike(tine.gain, time, velocity * 0.018, 0.001, 0.16);
  tine.connect(createChannel(studio, pan));
  playTone(context, { type: "sine", frequency: frequency * 7 }, time, 0.18, tine);
}

/** A slow, blurred chord that sits behind everything else. */
export function atmosphere(studio: Studio, { time, note, duration, velocity = 1 }: Note) {
  const { context } = studio;
  const filter = new BiquadFilterNode(context, { type: "lowpass", frequency: 420, Q: 0.4 });
  filter.frequency.setValueAtTime(420, time);
  filter.frequency.linearRampToValueAtTime(900, time + duration * 0.55);
  filter.frequency.linearRampToValueAtTime(420, time + duration + 0.5);
  const level = new GainNode(context, { gain: 0 });
  level.gain.setValueAtTime(0, time);
  level.gain.linearRampToValueAtTime(velocity * 0.05, time + duration * 0.4);
  level.gain.linearRampToValueAtTime(0, time + duration + 0.6);
  filter.connect(level).connect(createChannel(studio, 0, 0.5));
  // Two copies, slightly out of tune with each other, shimmer against one another.
  for (const [detune, pan] of [
    [-7, -0.6],
    [7, 0.6],
  ] as const) {
    const side = new StereoPannerNode(context, { pan });
    side.connect(filter);
    playTone(
      context,
      { type: "sawtooth", frequency: midiToFrequency(note), detune },
      time,
      duration + 0.62,
      side,
    );
  }
}

export function pluck(studio: Studio, { time, note, duration, velocity = 1, pan = 0.25 }: Note) {
  const { context } = studio;
  const filter = new BiquadFilterNode(context, { type: "lowpass", Q: 2 });
  filter.frequency.setValueAtTime(3200, time);
  filter.frequency.exponentialRampToValueAtTime(500, time + duration * 0.6);
  const level = new GainNode(context, { gain: 0 });
  strike(level.gain, time, velocity * 0.16, 0.004, duration);
  filter.connect(level).connect(createChannel(studio, pan, 0.5));
  playTone(
    context,
    { type: "triangle", frequency: midiToFrequency(note) },
    time,
    duration + 0.02,
    filter,
  );
}

export function bell(studio: Studio, { time, note, duration, velocity = 1, pan = 0 }: Note) {
  const { context } = studio;
  const output = createChannel(studio, pan, 0.6);
  // Overtones that are not whole multiples are what make metal sound like metal.
  for (const [ratio, amount, length] of [
    [1, 0.2, 1],
    [2.76, 0.09, 0.55],
    [5.4, 0.04, 0.25],
  ] as const) {
    const level = new GainNode(context, { gain: 0 });
    strike(level.gain, time, velocity * amount, 0.002, duration * length);
    level.connect(output);
    const frequency = midiToFrequency(note) * ratio;
    playTone(context, { type: "sine", frequency }, time, duration * length + 0.02, level);
  }
}

/** Filtered noise that opens and closes like a wave. */
export function sweep(studio: Studio, { time, velocity = 1 }: Hit, duration = 2.4) {
  const filter = new BiquadFilterNode(studio.context, { type: "bandpass", Q: 1.8 });
  filter.frequency.setValueAtTime(320, time);
  filter.frequency.exponentialRampToValueAtTime(4200, time + duration * 0.6);
  filter.frequency.exponentialRampToValueAtTime(900, time + duration);
  const level = new GainNode(studio.context, { gain: 0 });
  level.gain.setValueAtTime(0, time);
  level.gain.linearRampToValueAtTime(velocity * 0.3, time + duration * 0.5);
  level.gain.linearRampToValueAtTime(0, time + duration);
  filter.connect(level).connect(createChannel(studio, 0, 0.5));
  playNoise(studio, time, duration, filter);
}
