import type { DeckId } from "@/types/mixer";
import { SAMPLE_RATE } from "./constants";
import { renderBassLoop, renderDrumLoop } from "./loops";
import * as pads from "./pads";

/** Anything that can produce a sound: a synthesizer function or a file. */
export type SoundSource = () => Promise<AudioBuffer>;

/**
 * Uses a file from `public/`, for example `fromFile("/audio/drums.wav")`.
 * See "Using your own audio" in docs/audio.md.
 */
export function fromFile(url: string): SoundSource {
  return async () => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Could not load ${url} (${response.status})`);
    const decoder = new OfflineAudioContext(2, 1, SAMPLE_RATE);
    return decoder.decodeAudioData(await response.arrayBuffer());
  };
}

/** Loops must be 96 BPM and 20 seconds long. */
export const LOOP_SOURCES: Record<DeckId, SoundSource> = {
  a: renderDrumLoop,
  b: renderBassLoop,
};

export const PAD_SOURCES: Record<DeckId, readonly SoundSource[]> = {
  a: [pads.renderKick, pads.renderClap, pads.renderHat, pads.renderPercussion],
  b: [pads.renderPianoChord, pads.renderPluck, pads.renderBell, pads.renderSweep],
};

const cache = new Map<SoundSource, Promise<AudioBuffer>>();

/** Produces each sound once. A failure is forgotten, so trying again really tries again. */
export function loadSound(source: SoundSource): Promise<AudioBuffer> {
  const cached = cache.get(source);
  if (cached) return cached;
  const loading = source();
  cache.set(source, loading);
  loading.catch(() => cache.delete(source));
  return loading;
}
