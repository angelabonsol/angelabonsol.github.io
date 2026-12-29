import { bandEnergy, rootMeanSquare } from "./math.ts";

export interface SignalLevels {
  /** Overall level. Each value is 0 to 1. */
  amplitude: number;
  low: number;
  mid: number;
  high: number;
}

/**
 * Reads the master signal for visuals. Every method refills and returns the same object, so
 * it can run each frame without creating garbage. Do not keep the result or put it in state.
 */
export class AudioAnalyser {
  private readonly node: AnalyserNode;
  private readonly frequencies: Uint8Array<ArrayBuffer>;
  private readonly waveform: Float32Array<ArrayBuffer>;
  private readonly levels: SignalLevels = { amplitude: 0, low: 0, mid: 0, high: 0 };

  constructor(node: AnalyserNode) {
    this.node = node;
    this.frequencies = new Uint8Array(node.frequencyBinCount);
    this.waveform = new Float32Array(node.fftSize);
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
    const { sampleRate } = this.node.context;
    const data = this.getFrequencyData();
    this.levels.amplitude = Math.min(1, rootMeanSquare(this.getTimeDomainData()));
    this.levels.low = bandEnergy(data, sampleRate, 20, 250);
    this.levels.mid = bandEnergy(data, sampleRate, 250, 4000);
    this.levels.high = bandEnergy(data, sampleRate, 4000, 16000);
    return this.levels;
  }
}
