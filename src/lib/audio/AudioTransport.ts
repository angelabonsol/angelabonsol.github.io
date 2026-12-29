import { loopPosition } from "./math.ts";

/**
 * The musical position both decks share. It stores the moment position 0 happened and
 * derives everything else from the audio clock, so there is no running count to drift.
 */
export class AudioTransport {
  private readonly loopSeconds: number;
  private running = false;
  private startedAt = 0;
  /** Clock time of position 0. Meaningful only while running. */
  private origin = 0;
  private pausedPosition = 0;

  constructor(loopSeconds: number) {
    this.loopSeconds = loopSeconds;
  }

  positionAt(time: number): number {
    return this.running ? loopPosition(time - this.origin, this.loopSeconds) : this.pausedPosition;
  }

  /** Runs from the saved position if stopped. Returns the position a deck should join at. */
  start(time: number): number {
    if (!this.running) {
      this.origin = time - this.pausedPosition;
      this.startedAt = time;
      this.running = true;
    }
    return this.positionAt(time);
  }

  /** Call once no deck is playing. */
  pause(time: number): void {
    if (!this.running) return;
    // A pause can arrive just before a scheduled start.
    this.pausedPosition = this.positionAt(Math.max(time, this.startedAt));
    this.running = false;
  }
}
