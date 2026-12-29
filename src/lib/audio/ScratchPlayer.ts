import { LOOP_SECONDS } from "./constants";

const PROCESSOR_URL = "/worklets/scratch-processor.js";

/** Loads the audio-thread code. Rejects where AudioWorklet is missing or blocked. */
export function loadScratchProcessor(context: BaseAudioContext): Promise<void> {
  // Browsers offer AudioWorklet only on secure pages, so it can be undefined.
  const worklet = context.audioWorklet as AudioWorklet | undefined;
  if (!worklet) return Promise.reject(new Error("AudioWorklet is not available."));
  return worklet.addModule(PROCESSOR_URL);
}

/** Sends one record's movements to `public/worklets/scratch-processor.js`. */
export class ScratchPlayer {
  private readonly context: BaseAudioContext;
  private readonly node: AudioWorkletNode;

  constructor(context: BaseAudioContext, buffer: AudioBuffer, output: AudioNode) {
    this.context = context;
    this.node = new AudioWorkletNode(context, "scratch", {
      numberOfInputs: 0,
      outputChannelCount: [2],
    });
    this.node.connect(output);
    // Copies, because the originals keep playing. Moving them avoids a second copy.
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) =>
      buffer.getChannelData(channel).slice(),
    );
    this.node.port.postMessage(
      { type: "load", channels, sampleRate: buffer.sampleRate, loopSeconds: LOOP_SECONDS },
      channels.map((data) => data.buffer),
    );
  }

  /** `speed` is 1 if the record was playing and 0 if it was still. */
  grab(position: number, speed: 0 | 1): void {
    this.node.port.postMessage({ type: "grab", position, speed, time: this.context.currentTime });
  }

  /** `offset` is the distance from where the record was grabbed, in seconds of sound. */
  move(offset: number): void {
    this.node.port.postMessage({ type: "move", offset });
  }

  release(speed: 0 | 1): void {
    this.node.port.postMessage({ type: "release", speed });
  }

  stop(): void {
    this.node.port.postMessage({ type: "stop" });
  }
}
