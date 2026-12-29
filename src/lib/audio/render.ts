import { LOOP_BARS, LOOP_SECONDS, SAMPLE_RATE } from "./constants";
import { createStudio, type Studio } from "./instruments";

/** Plays instruments into memory, faster than real time and off the main thread. */
function record(play: (studio: Studio) => void, seconds: number): Promise<AudioBuffer> {
  const length = Math.round(seconds * SAMPLE_RATE);
  const context = new OfflineAudioContext(2, length, SAMPLE_RATE);
  play(createStudio(context, context.destination));
  return context.startRendering();
}

/** Scales a sound so its loudest sample is `peak`. This gives every sound a known level. */
function setPeak(buffer: AudioBuffer, peak: number): void {
  const channels = [buffer.getChannelData(0), buffer.getChannelData(1)];
  let loudest = 0;
  for (const data of channels) {
    for (const sample of data) loudest = Math.max(loudest, Math.abs(sample));
  }
  if (loudest === 0) return;
  for (const data of channels) {
    for (let i = 0; i < data.length; i++) data[i]! *= peak / loudest;
  }
}

export async function renderSound(
  play: (studio: Studio) => void,
  { seconds, peak }: { seconds: number; peak: number },
): Promise<AudioBuffer> {
  const sound = await record(play, seconds);
  // End with a short fade, because the reverb may not have finished.
  const fade = Math.round(0.05 * SAMPLE_RATE);
  for (let channel = 0; channel < 2; channel++) {
    const data = sound.getChannelData(channel);
    for (let i = 1; i <= fade; i++) data[data.length - i]! *= (i - 1) / fade;
  }
  setPeak(sound, peak);
  return sound;
}

/**
 * Renders a loop one bar at a time, which is much faster than scheduling every note at once.
 *
 * Each bar is recorded with `tail` extra seconds, then mixed in where it belongs. The last
 * bar's tail lands at the beginning, so notes and reverb ring across the loop point.
 */
export async function renderLoop(
  playBar: (studio: Studio, bar: number) => void,
  { tail, peak }: { tail: number; peak: number },
): Promise<AudioBuffer> {
  const length = LOOP_SECONDS * SAMPLE_RATE;
  const barLength = length / LOOP_BARS;
  const loop = new AudioBuffer({ numberOfChannels: 2, length, sampleRate: SAMPLE_RATE });

  for (let bar = 0; bar < LOOP_BARS; bar++) {
    const recording = await record(
      (studio) => playBar(studio, bar),
      barLength / SAMPLE_RATE + tail,
    );
    for (let channel = 0; channel < 2; channel++) {
      const from = recording.getChannelData(channel);
      const to = loop.getChannelData(channel);
      for (let i = 0; i < from.length; i++) to[(bar * barLength + i) % length]! += from[i]!;
    }
  }
  setPeak(loop, peak);
  return loop;
}
