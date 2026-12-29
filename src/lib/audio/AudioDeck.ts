import {
  FADE_IN,
  FADE_OUT,
  GRAB_SMOOTHING,
  LOOP_SECONDS,
  RELEASE_SMOOTHING,
  SMOOTHING,
} from "./constants";
import { ScratchPlayer } from "./ScratchPlayer";

interface Playback {
  source: AudioBufferSourceNode;
  envelope: GainNode;
}

/**
 * One deck's path:
 *
 *   source → start/stop envelope → live ─┐
 *                     scratch voice → hand ┴→ volume → crossfader → output
 *
 * While a hand holds the record, `live` is silent but its source keeps running. Letting go
 * fades back to it, so the deck is in time without any correction. DJs call this slip mode.
 */
export class AudioDeck {
  private readonly context: BaseAudioContext;
  private readonly volume: GainNode;
  private readonly crossfade: GainNode;
  private readonly live: GainNode;
  private readonly hand: GainNode;
  private scratch: ScratchPlayer | null = null;
  private held = false;
  private playback: Playback | null = null;

  constructor(context: BaseAudioContext, output: AudioNode, volume: number, crossfade: number) {
    this.context = context;
    this.volume = new GainNode(context, { gain: volume });
    this.crossfade = new GainNode(context, { gain: crossfade });
    this.volume.connect(this.crossfade).connect(output);
    this.live = new GainNode(context);
    this.hand = new GainNode(context, { gain: 0 });
    this.live.connect(this.volume);
    this.hand.connect(this.volume);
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
    source.connect(envelope).connect(this.live);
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
    if (this.held) {
      this.letGo();
      this.scratch?.stop();
    }
    if (!this.playback) return;
    this.playback.source.stop();
    this.playback.envelope.disconnect();
    this.playback = null;
  }

  /** Call once `loadScratchProcessor` has finished. */
  enableScratching(buffer: AudioBuffer): void {
    this.scratch ??= new ScratchPlayer(this.context, buffer, this.hand);
  }

  /** Hands the sound over to the record. Without a scratch voice, the deck plays on. */
  grab(position: number): void {
    if (!this.scratch || this.held) return;
    this.held = true;
    this.scratch.grab(position, this.playback ? 1 : 0);
    this.fadeToHand(1, GRAB_SMOOTHING);
  }

  moveRecord(offset: number): void {
    if (this.held) this.scratch?.move(offset);
  }

  letGo(): void {
    if (!this.held) return;
    this.held = false;
    this.scratch?.release(this.playback ? 1 : 0);
    this.fadeToHand(0, RELEASE_SMOOTHING);
  }

  private fadeToHand(amount: 0 | 1, smoothing: number): void {
    const now = this.context.currentTime;
    this.hand.gain.setTargetAtTime(amount, now, smoothing);
    this.live.gain.setTargetAtTime(1 - amount, now, smoothing);
  }
}
