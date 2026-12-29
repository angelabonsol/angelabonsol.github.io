/**
 * Plays a loop at the speed of a hand, forward or backward.
 *
 * This file runs on the browser's audio thread, which loads it by address, so it is plain
 * JavaScript with no imports. The tests load this same file.
 */

/** How tightly sound follows the hand, in radians per second. */
const STIFFNESS = 120;
/**
 * Seconds over which each movement is spread. A pointer reports about 60 jumps a second; played
 * directly, they would make the pitch wobble by 15% or more. Spreading them over longer than the
 * gap between reports keeps a steady hand within 4%. In all, sound trails the hand by about 44 ms.
 */
const GLIDE = 0.03;
/** Fastest playback, as a multiple of normal speed. Beyond this, hands only make noise. */
const MAX_SPEED = 6;
/** Below this speed the sound fades out, because a still record is silent. */
const QUIET_SPEED = 0.08;
/** Seconds to fade when the voice starts or jumps, which prevents clicks. */
const FADE = 0.004;
/** Seconds for a released record to get back to speed, as a time constant. */
const RECOVERY = 0.04;
/** Seconds the voice keeps running after release, while the mixer fades it out. */
const TAIL = 0.3;

/** Puts any position, including a negative one, inside a loop. */
export function wrapPosition(position, length) {
  const wrapped = position % length;
  return wrapped < 0 ? wrapped + length : wrapped;
}

/**
 * The value between two samples, from a smooth curve through the four nearest (Catmull-Rom).
 * `position` must be from 0 up to `length`; neighbors wrap around the loop.
 */
export function interpolate(data, position, length) {
  const i = Math.floor(position);
  const t = position - i;
  const before = data[i === 0 ? length - 1 : i - 1];
  const from = data[i];
  const to = data[i + 1 < length ? i + 1 : i + 1 - length];
  const after = data[i + 2 < length ? i + 2 : i + 2 - length];
  const a = 1.5 * (from - to) + 0.5 * (after - before);
  const b = before - 2.5 * from + 2 * to - 0.5 * after;
  const c = 0.5 * (to - before);
  return ((a * t + b) * t + c) * t + from;
}

export class ScratchVoice {
  constructor(outputRate) {
    this.outputRate = outputRate;
    this.channels = null;
    this.bufferRate = outputRate;
    /** Loop length in samples. */
    this.length = 0;
    this.active = false;
    this.held = false;
    /** Samples into the loop. */
    this.position = 0;
    /** Speed relative to normal. Negative is backward. */
    this.speed = 0;
    /** Seconds the sound still has to travel to reach the hand. */
    this.distance = 0;
    /** Movement not yet passed on, and how much of it to pass on per sample. */
    this.pending = 0;
    this.glide = 0;
    /** Where the hand is, in seconds from where it took hold. */
    this.offset = 0;
    /** Speed to settle at after release. */
    this.restSpeed = 0;
    this.remaining = 0;
    this.fade = 0;
    /** A new starting position, waiting for the old sound to fade. */
    this.jump = null;
  }

  load(channels, bufferRate, loopSeconds) {
    this.channels = channels;
    this.bufferRate = bufferRate;
    this.length = Math.min(channels[0].length, Math.round(loopSeconds * bufferRate));
  }

  /** `seconds` is the position in the loop, and `speed` is how fast it was already moving. */
  grab(seconds, speed) {
    if (!this.channels) return;
    const position = wrapPosition(seconds * this.bufferRate, this.length);
    if (this.active) {
      this.jump = position;
    } else {
      this.position = position;
      this.fade = 0;
    }
    this.active = true;
    this.held = true;
    this.speed = speed;
    this.distance = 0;
    this.pending = 0;
    this.glide = 0;
    this.offset = 0;
  }

  /** `offset` is how far the hand has moved the record since `grab`, in seconds of sound. */
  move(offset) {
    if (!this.held) return;
    this.pending += offset - this.offset;
    this.glide = this.pending / (GLIDE * this.outputRate);
    this.offset = offset;
  }

  release(restSpeed) {
    if (!this.held) return;
    this.held = false;
    this.restSpeed = restSpeed;
    this.remaining = Math.round(TAIL * this.outputRate);
  }

  stop() {
    this.active = false;
    this.held = false;
    this.jump = null;
  }

  /** Fills one block. `outputs` holds an array of samples per channel, already silent. */
  render(outputs) {
    if (!this.active) return;
    const { channels, length, outputRate } = this;
    const seconds = 1 / outputRate;
    const samplesPerSecond = this.bufferRate;
    const fadeStep = 1 / (FADE * outputRate);
    const recovery = 1 - Math.exp(-seconds / RECOVERY);
    const frames = outputs[0].length;

    for (let frame = 0; frame < frames; frame++) {
      if (this.held) {
        if (Math.abs(this.pending) > Math.abs(this.glide)) {
          this.pending -= this.glide;
          this.distance += this.glide;
        } else {
          this.distance += this.pending;
          this.pending = 0;
        }
        // A critically damped spring: the quickest approach that never overshoots.
        const pull = STIFFNESS * STIFFNESS * this.distance - 2 * STIFFNESS * this.speed;
        this.speed += pull * seconds;
      } else {
        this.speed += (this.restSpeed - this.speed) * recovery;
        if (--this.remaining <= 0) {
          this.stop();
          return;
        }
      }
      this.speed = Math.min(MAX_SPEED, Math.max(-MAX_SPEED, this.speed));
      this.distance -= this.speed * seconds;

      if (this.jump === null) {
        this.fade = Math.min(1, this.fade + fadeStep);
      } else {
        this.fade -= fadeStep;
        if (this.fade <= 0) {
          this.fade = 0;
          this.position = this.jump;
          this.jump = null;
        }
      }

      this.position = wrapPosition(
        this.position + this.speed * samplesPerSecond * seconds,
        length,
      );
      const level = this.fade * Math.min(1, Math.abs(this.speed) / QUIET_SPEED);
      for (let channel = 0; channel < outputs.length; channel++) {
        const data = channels[Math.min(channel, channels.length - 1)];
        outputs[channel][frame] = level * interpolate(data, this.position, length);
      }
    }
  }
}

// These names exist only on the audio thread.
if (typeof registerProcessor === "function") {
  registerProcessor(
    "scratch",
    class extends AudioWorkletProcessor {
      constructor() {
        super();
        this.voice = new ScratchVoice(sampleRate);
        this.port.onmessage = ({ data }) => {
          const { voice } = this;
          if (data.type === "load") voice.load(data.channels, data.sampleRate, data.loopSeconds);
          // The record kept turning while this message was on its way.
          if (data.type === "grab") {
            voice.grab(data.position + (currentTime - data.time) * data.speed, data.speed);
          }
          if (data.type === "move") voice.move(data.offset);
          if (data.type === "release") voice.release(data.speed);
          if (data.type === "stop") voice.stop();
        };
      }

      process(_inputs, outputs) {
        this.voice.render(outputs[0]);
        return true;
      }
    },
  );
}
