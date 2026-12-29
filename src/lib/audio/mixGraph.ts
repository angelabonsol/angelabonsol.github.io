import type { DeckId, MixerState } from "@/types/mixer";
import { AudioAnalyser } from "./AudioAnalyser";
import { AudioDeck } from "./AudioDeck";
import { MASTER_VOLUME, PAD_VOLUME, SMOOTHING } from "./constants";
import { equalPowerGains, volumeToGain } from "./math.ts";
import { PadPlayer } from "./PadPlayer";

export interface MixGraph {
  decks: Record<DeckId, AudioDeck>;
  pads: PadPlayer;
  analyser: AudioAnalyser;
  setSoundOn(on: boolean, smooth: boolean): void;
}

/**
 * Wires the mixer:
 *
 *   deck A, deck B, pads → master bus → compressor → volume → mute → analyser → speakers
 */
export function createMixGraph(context: BaseAudioContext, state: MixerState): MixGraph {
  const bus = new GainNode(context);
  const compressor = new DynamicsCompressorNode(context, {
    threshold: -14,
    knee: 12,
    ratio: 4,
    attack: 0.004,
    release: 0.18,
  });
  const volume = new GainNode(context, { gain: MASTER_VOLUME });
  const mute = new GainNode(context, { gain: state.soundOn ? 1 : 0 });
  // Unsmoothed: the built-in smoothing advances once per read, so it would depend on the
  // frame rate. Visuals smooth by elapsed time instead.
  const analyser = new AnalyserNode(context, { fftSize: 2048, smoothingTimeConstant: 0 });
  bus.connect(compressor).connect(volume).connect(mute).connect(analyser);
  analyser.connect(context.destination);

  const fader = equalPowerGains(state.crossfade);
  const createDeck = (id: DeckId) =>
    new AudioDeck(context, bus, volumeToGain(state.decks[id].volume), fader[id]);

  const padBus = new GainNode(context, { gain: PAD_VOLUME });
  padBus.connect(bus);

  return {
    decks: { a: createDeck("a"), b: createDeck("b") },
    pads: new PadPlayer(context, padBus),
    analyser: new AudioAnalyser(analyser),
    setSoundOn: (on, smooth) =>
      mute.gain.setTargetAtTime(on ? 1 : 0, context.currentTime, smooth ? SMOOTHING : 0),
  };
}
