import { INITIAL_MIXER_STATE } from "@/lib/mixer/constants";
import { clamp } from "@/lib/mixer/math";
import type { DeckId, DeckState, MixerState } from "@/types/mixer";
import type { AudioAnalyser } from "./AudioAnalyser";
import { AudioTransport } from "./AudioTransport";
import { LOOP_SECONDS, RESUME_TIMEOUT_MS, START_DELAY } from "./constants";
import { equalPowerGains, volumeToGain } from "./math.ts";
import { createMixGraph, type MixGraph } from "./mixGraph";
import { loadScratchProcessor } from "./ScratchPlayer";
import { LOOP_SOURCES, loadSound, PAD_SOURCES } from "./sources";

const DECK_IDS: readonly DeckId[] = ["a", "b"];

async function loadLoop(id: DeckId): Promise<AudioBuffer> {
  const buffer = await loadSound(LOOP_SOURCES[id]);
  if (buffer.duration < LOOP_SECONDS - 0.001) {
    throw new Error(`The Deck ${id.toUpperCase()} loop must be ${LOOP_SECONDS} seconds long.`);
  }
  return buffer;
}

/**
 * Plays the mixer and is the single owner of its state. It knows nothing about React:
 * the interface subscribes, so it can only show what the engine is really doing.
 *
 * Creating an engine touches no browser API. Audio begins on the first play or pad press.
 */
export class AudioEngine {
  private state: MixerState = INITIAL_MIXER_STATE;
  private readonly listeners = new Set<() => void>();
  private readonly transport = new AudioTransport(LOOP_SECONDS);
  private context: AudioContext | null = null;
  private graph: MixGraph | null = null;
  /** Identifies the latest play request, so a cancelled one cannot finish later. */
  private readonly requests: Record<DeckId, number> = { a: 0, b: 0 };
  /** After the first sound or the first use of the switch, only the switch changes it. */
  private soundDecided = false;
  private retryAction: (() => void) | null = null;

  readonly getState = (): MixerState => this.state;

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  /**
   * Live signal data for visuals, or null while no audio is running. A suspended context
   * would keep repeating its last reading.
   */
  get analyser(): AudioAnalyser | null {
    return this.context?.state === "running" ? (this.graph?.analyser ?? null) : null;
  }

  /** Seconds into the loop, or null when no deck is playing. */
  getPosition(): number | null {
    if (!this.context || this.playingDecks().length === 0) return null;
    return this.transport.positionAt(this.context.currentTime);
  }

  /** Creates every sound ahead of time. Needs no user gesture and plays nothing. */
  async prepare(): Promise<void> {
    // Pads first: they are quick to create, and a drum hit is the least able to wait.
    const sources = [...PAD_SOURCES.a, ...PAD_SOURCES.b, LOOP_SOURCES.a, LOOP_SOURCES.b];
    for (const source of sources) {
      // A failure is reported if the visitor asks for that sound.
      await loadSound(source).catch(() => undefined);
    }
  }

  togglePlaying(id: DeckId): void {
    if (this.state.decks[id].status === "stopped") void this.play(id);
    else this.pause(id);
  }

  setVolume(id: DeckId, value: number): void {
    const volume = clamp(value);
    this.updateDeck(id, { volume });
    this.graph?.decks[id].setVolume(volumeToGain(volume));
  }

  setCrossfade(value: number): void {
    const crossfade = clamp(value);
    this.update({ crossfade });
    const gains = equalPowerGains(crossfade);
    for (const id of DECK_IDS) this.graph?.decks[id].setCrossfade(gains[id]);
  }

  toggleSound(): void {
    this.soundDecided = true;
    this.setSoundOn(!this.state.soundOn, true);
  }

  async triggerPad(id: DeckId, pad: number): Promise<void> {
    const source = PAD_SOURCES[id][pad];
    if (!source) return;
    this.update({ problem: null });
    try {
      // Browsers require audio to be started inside the click itself, before any waiting.
      const { graph, ready } = this.startAudio();
      const [buffer] = await Promise.all([loadSound(source), ready]);
      this.activateSound();
      graph.pads.play(buffer);
    } catch (error) {
      this.fail(error, () => void this.triggerPad(id, pad));
    }
  }

  /**
   * A hand takes hold of a record. This never starts audio: turning a paused record is heard
   * only if something has already been played.
   */
  grabRecord(id: DeckId): void {
    if (this.context?.state !== "running") return;
    this.graph?.decks[id].grab(this.transport.positionAt(this.context.currentTime));
  }

  /** `offset` is how far the record has been moved since the grab, in seconds of sound. */
  moveRecord(id: DeckId, offset: number): void {
    this.graph?.decks[id].moveRecord(offset);
  }

  releaseRecord(id: DeckId): void {
    this.graph?.decks[id].letGo();
  }

  /** Repeats whatever last failed or was interrupted. */
  retry(): void {
    const action = this.retryAction;
    this.retryAction = null;
    action?.();
  }

  /** Silences everything when the console leaves the page. It can be used again later. */
  release(): void {
    this.stopImmediately();
    void this.context?.suspend();
  }

  private async play(id: DeckId): Promise<void> {
    const request = ++this.requests[id];
    this.updateDeck(id, { status: "loading" });
    this.update({ problem: null });
    try {
      const { context, graph, ready } = this.startAudio();
      const [buffer] = await Promise.all([loadLoop(id), ready]);
      if (request !== this.requests[id]) return;

      this.activateSound();
      const time = context.currentTime + START_DELAY;
      graph.decks[id].start(buffer, time, this.transport.start(time));
      this.updateDeck(id, { status: "playing" });
    } catch (error) {
      if (request !== this.requests[id]) return;
      this.updateDeck(id, { status: "stopped" });
      this.fail(error, () => void this.play(id));
    }
  }

  private pause(id: DeckId): void {
    this.requests[id]++;
    this.updateDeck(id, { status: "stopped" });
    if (!this.context) return;
    const now = this.context.currentTime;
    this.graph?.decks[id].stop(now);
    if (this.playingDecks().length === 0) this.transport.pause(now);
  }

  /** Creates the one AudioContext if needed, and asks the browser to run it. */
  private startAudio(): { context: AudioContext; graph: MixGraph; ready: Promise<void> } {
    if (!this.context || !this.graph || this.context.state === "closed") {
      const context = new AudioContext();
      this.graph = createMixGraph(context, this.state);
      this.context = context;
      context.addEventListener("statechange", () => this.handleInterruption(context));
      void this.enableScratching(context, this.graph);
    }
    return { context: this.context, graph: this.graph, ready: this.resume(this.context) };
  }

  /** Runs beside playback, which does not wait for it or depend on it. */
  private async enableScratching(context: AudioContext, graph: MixGraph): Promise<void> {
    try {
      await loadScratchProcessor(context);
      for (const id of DECK_IDS) graph.decks[id].enableScratching(await loadLoop(id));
    } catch (error) {
      console.info("DJ console: records will not scratch in this browser.", error);
    }
  }

  private async resume(context: AudioContext): Promise<void> {
    if (context.state === "running") return;
    // Without permission some browsers never settle this promise, so it needs a limit.
    const limit = new Promise((resolve) => setTimeout(resolve, RESUME_TIMEOUT_MS));
    await Promise.race([context.resume(), limit]);
    if (this.isStopped(context)) throw new Error("The browser did not allow audio to start.");
  }

  private isStopped(context: AudioContext): boolean {
    return context.state !== "running";
  }

  /** A phone call or a lost audio device can stop the context while decks are playing. */
  private handleInterruption(context: AudioContext): void {
    if (!this.isStopped(context)) return;
    const interrupted = this.playingDecks();
    if (interrupted.length === 0) {
      // A deck that is still loading reports its own failure, so only let go of the records.
      for (const id of DECK_IDS) this.graph?.decks[id].cut();
      return;
    }
    this.stopImmediately();
    this.retryAction = () => interrupted.forEach((id) => void this.play(id));
    this.update({ problem: "interrupted" });
  }

  private stopImmediately(): void {
    for (const id of DECK_IDS) {
      this.requests[id]++;
      this.graph?.decks[id].cut();
      this.updateDeck(id, { status: "stopped" });
    }
    if (this.context) this.transport.pause(this.context.currentTime);
  }

  private fail(error: unknown, retry: () => void): void {
    console.error("DJ console:", error);
    this.retryAction = retry;
    this.update({ problem: "failed" });
  }

  /** The first sound switches the master on. After that, mute is the visitor's choice. */
  private activateSound(): void {
    if (this.soundDecided) return;
    this.soundDecided = true;
    // Nothing is playing yet, so there is nothing to fade and the first hit stays crisp.
    this.setSoundOn(true, false);
  }

  private setSoundOn(soundOn: boolean, smooth: boolean): void {
    this.update({ soundOn });
    this.graph?.setSoundOn(soundOn, smooth);
  }

  private playingDecks(): DeckId[] {
    return DECK_IDS.filter((id) => this.state.decks[id].status === "playing");
  }

  private updateDeck(id: DeckId, change: Partial<DeckState>): void {
    const { decks } = this.state;
    this.update({ decks: { ...decks, [id]: { ...decks[id], ...change } } });
  }

  private update(change: Partial<MixerState>): void {
    this.state = { ...this.state, ...change };
    for (const listener of this.listeners) listener();
  }
}

/** Shared by the whole page, so re-rendering or remounting never creates a second one. */
export const audioEngine = new AudioEngine();
