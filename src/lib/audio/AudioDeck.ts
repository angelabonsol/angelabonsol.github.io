import { FADE_IN, FADE_OUT, LOOP_SECONDS, SMOOTHING } from "./constants";

interface Playback {
  source: AudioBufferSourceNode;
  envelope: GainNode;
}

/** One deck's path: source, start/stop envelope, volume, crossfader, then the output. */
export class AudioDeck {
  private readonly context: BaseAudioContext;
  private readonly volume: GainNode;
  private readonly crossfade: GainNode;
  private playback: Playback | null = null;

  constructor(context: BaseAudioContext, output: AudioNode, volume: number, crossfade: number) {
    this.context = context;
    this.volume = new GainNode(context, { gain: volume });
    this.crossfade = new GainNode(context, { gain: crossfade });
    this.volume.connect(this.crossfade).connect(output);
  }

  setVolume(gain: number): void {
    this.volume.gain.setTargetAtTime(gain, this.context.currentTime, SMOOTHING);
  }

  setCrossfade(gain: number): void {
    this.crossfade.gain.setTargetAtTime(gain, this.context.currentTime, SMOOTHING);
  }

  /** `offset` is the position in the loop to begin from, in seconds. */
  start(buffer: AudioBuffer, time: number, offset: number): void {
    this.stop(time);
    // A buffer source plays once by design, so every start needs a new one.
    const source = new AudioBufferSourceNode(this.context, {
      buffer,
      loop: true,
      loopEnd: LOOP_SECONDS,
    });
    const envelope = new GainNode(this.context, { gain: 0 });
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(1, time + FADE_IN);
    source.connect(envelope).connect(this.volume);
    source.onended = () => {
      source.disconnect();
      envelope.disconnect();
    };
    source.start(time, offset);
    this.playback = { source, envelope };
  }

  /** Fades out, then stops. The source disconnects itself when it ends. */
  stop(time: number): void {
    if (!this.playback) return;
    const { source, envelope } = this.playback;
    envelope.gain.cancelScheduledValues(time);
    envelope.gain.setTargetAtTime(0, time, FADE_OUT / 5);
    source.stop(time + FADE_OUT);
    this.playback = null;
  }

  /** Stops at once, for when the audio clock is no longer running and cannot fade. */
  cut(): void {
    if (!this.playback) return;
    this.playback.source.stop();
    this.playback.envelope.disconnect();
    this.playback = null;
  }
}
