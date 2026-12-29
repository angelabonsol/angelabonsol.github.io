import { FADE_OUT, MAX_PAD_VOICES, MAX_VOICES_PER_PAD } from "./constants";

interface Voice {
  buffer: AudioBuffer;
  source: AudioBufferSourceNode;
  gain: GainNode;
}

/** Plays one-shot samples and limits how many can overlap. */
export class PadPlayer {
  private readonly context: BaseAudioContext;
  private readonly output: AudioNode;
  /** Oldest first. */
  private voices: Voice[] = [];

  constructor(context: BaseAudioContext, output: AudioNode) {
    this.context = context;
    this.output = output;
  }

  play(buffer: AudioBuffer): void {
    const repeats = this.voices.filter((voice) => voice.buffer === buffer);
    if (repeats.length >= MAX_VOICES_PER_PAD) this.release(repeats[0]);
    if (this.voices.length >= MAX_PAD_VOICES) this.release(this.voices[0]);

    const source = new AudioBufferSourceNode(this.context, { buffer });
    const gain = new GainNode(this.context);
    const voice = { buffer, source, gain };
    source.connect(gain).connect(this.output);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      this.forget(voice);
    };
    source.start();
    this.voices.push(voice);
  }

  private release(voice: Voice | undefined): void {
    if (!voice) return;
    const now = this.context.currentTime;
    voice.gain.gain.setTargetAtTime(0, now, FADE_OUT / 5);
    voice.source.stop(now + FADE_OUT);
    this.forget(voice);
  }

  private forget(voice: Voice): void {
    this.voices = this.voices.filter((other) => other !== voice);
  }
}
