import { bandEnergy, frequencyBins, rootMeanSquare } from "./math.ts";

export interface SignalLevels {
  /** Overall level. Each value is 0 to 1. */
  amplitude: number;
  bass: number;
  mid: number;
  treble: number;
}

/** In hertz. */
const BANDS = { bass: [20, 250], mid: [250, 2000], treble: [2000, 12000] } as const;

/**
 * Reads the master signal for visuals. Every method refills and returns the same object, so
 * it can run each frame without creating garbage. Do not keep the result or put it in state.
 */
export class AudioAnalyser {
  private readonly node: AnalyserNode;
  private readonly frequencies: Uint8Array<ArrayBuffer>;
  private readonly waveform: Float32Array<ArrayBuffer>;
  private readonly bins: Record<keyof typeof BANDS, { first: number; last: number }>;
  private readonly levels: SignalLevels = { amplitude: 0, bass: 0, mid: 0, treble: 0 };

  constructor(node: AnalyserNode) {
    this.node = node;
    this.frequencies = new Uint8Array(node.frequencyBinCount);
    this.waveform = new Float32Array(node.fftSize);
    const getBins = ([low, high]: readonly [number, number]) =>
      frequencyBins(low, high, node.context.sampleRate, node.fftSize);
    this.bins = {
      bass: getBins(BANDS.bass),
      mid: getBins(BANDS.mid),
      treble: getBins(BANDS.treble),
    };
  }

  getFrequencyData(): Uint8Array {
    this.node.getByteFrequencyData(this.frequencies);
    return this.frequencies;
  }

  getTimeDomainData(): Float32Array {
    this.node.getFloatTimeDomainData(this.waveform);
    return this.waveform;
  }

  getLevels(): SignalLevels {
    const data = this.getFrequencyData();
    this.levels.amplitude = Math.min(1, rootMeanSquare(this.getTimeDomainData()));
    this.levels.bass = bandEnergy(data, this.bins.bass);
    this.levels.mid = bandEnergy(data, this.bins.mid);
    this.levels.treble = bandEnergy(data, this.bins.treble);
    return this.levels;
  }
}
