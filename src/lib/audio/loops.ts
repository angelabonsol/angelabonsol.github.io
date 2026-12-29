import { BEATS_PER_BAR, LOOP_BARS, SECONDS_PER_BEAT } from "./constants";
import * as play from "./instruments";
import { renderLoop } from "./render";

/** Delay for every second sixteenth note. A little lateness gives the groove its sway. */
const SWING = 0.02;

/** Seconds from the start of the bar. Beats count from 0. */
function at(beat: number): number {
  const isOffSixteenth = Math.round(beat * 4) % 2 === 1;
  return beat * SECONDS_PER_BEAT + (isOffSixteenth ? SWING : 0);
}

const beats = (count: number) => count * SECONDS_PER_BEAT;
const SIXTEENTHS = Array.from({ length: BEATS_PER_BAR * 4 }, (_, i) => i / 4);

/** Deck A. */
export function renderDrumLoop(): Promise<AudioBuffer> {
  const random = play.createRandom(4);
  /** Human players never hit twice at quite the same strength. */
  const vary = (velocity: number) => velocity * (0.82 + 0.36 * random());

  return renderLoop(
    (studio, bar) => {
      const isAnswer = bar % 2 === 1;

      for (const beat of isAnswer ? [0, 1.75, 2.5] : [0, 2.5]) {
        play.kick(studio, { time: at(beat), velocity: beat === 0 ? 1 : 0.78 });
      }
      for (const beat of [1, 3]) play.clap(studio, { time: at(beat), velocity: 0.8 });

      for (const beat of SIXTEENTHS) {
        const time = at(beat);
        const isEighth = Math.round(beat * 4) % 2 === 0;
        if (isEighth) {
          play.hat(studio, { time, velocity: vary(beat % 1 === 0 ? 0.62 : 0.9) });
        } else if (random() < 0.3) {
          play.hat(studio, { time, velocity: vary(0.32) });
        }
        play.shaker(studio, { time, velocity: vary(isEighth ? 0.35 : 0.75) });
      }

      if (isAnswer) {
        play.hat(studio, { time: at(3.5), velocity: 0.5 }, 0.24);
        play.woodblock(studio, { time: at(2.25), velocity: 0.45 });
        play.woodblock(studio, { time: at(2.75), velocity: 0.6 }, 0.84);
      } else {
        play.woodblock(studio, { time: at(0.75), velocity: 0.4, pan: -0.4 }, 1.12);
      }

      // A small fill leads back to the beginning.
      if (bar === LOOP_BARS - 1) {
        play.kick(studio, { time: at(3.25), velocity: 0.6 });
        play.clap(studio, { time: at(3.5), velocity: 0.38 });
        play.clap(studio, { time: at(3.75), velocity: 0.52 });
      }
    },
    { tail: 2.3, peak: 0.85 },
  );
}

/** One bar each, in E♭ major. Numbers are MIDI notes; 60 is middle C. */
const CHORDS = [
  { name: "A♭maj9", bass: 44, fifth: 39, notes: [60, 63, 67, 70] },
  { name: "Gm7", bass: 43, fifth: 38, notes: [58, 62, 65, 70] },
  { name: "Cm9", bass: 36, fifth: 43, notes: [58, 62, 63, 67] },
  { name: "E♭maj9", bass: 39, fifth: 46, notes: [58, 62, 65, 67] },
  { name: "Fm9", bass: 41, fifth: 36, notes: [56, 60, 63, 67] },
  { name: "Gm7", bass: 43, fifth: 38, notes: [58, 62, 65, 70] },
  { name: "A♭maj9", bass: 44, fifth: 39, notes: [60, 63, 67, 70] },
  { name: "B♭9sus", bass: 46, fifth: 41, notes: [60, 63, 65, 68] },
];

/** Sparse replies between the chords, by bar: [beat, note]. */
const ACCENTS: Record<number, [number, number][]> = {
  1: [[2.5, 77], [3, 74], [3.5, 70]],
  3: [[1.5, 74], [2.5, 77], [3.25, 79]],
  5: [[2.5, 74], [3.5, 70]],
  7: [[2, 72], [2.5, 75], [3.25, 77]],
};

/** Deck B. */
export function renderBassLoop(): Promise<AudioBuffer> {
  return renderLoop(
    (studio, bar) => {
      const chord = CHORDS[bar]!;
      const next = CHORDS[(bar + 1) % CHORDS.length]!;

      const line = [
        { beat: 0, note: chord.bass, length: 1.3, velocity: 1 },
        { beat: 1.75, note: chord.bass, length: 0.4, velocity: 0.7 },
        { beat: 2.5, note: chord.fifth, length: 0.8, velocity: 0.85 },
        // Leads into the next bar.
        { beat: 3.5, note: next.bass, length: 0.35, velocity: 0.6 },
      ];
      for (const { beat, note, length, velocity } of line) {
        play.bass(studio, { time: at(beat), note, duration: beats(length), velocity });
      }

      chord.notes.forEach((note, i) => {
        // Rolling the notes slightly sounds like a hand rather than a machine.
        const roll = i * 0.014;
        const pan = -0.3 + i * 0.2;
        const long = { note, pan, duration: beats(2.6), velocity: 0.8 };
        const short = { note, pan, duration: beats(1.5), velocity: 0.45 };
        play.electricPiano(studio, { ...long, time: at(0) + roll });
        play.electricPiano(studio, { ...short, time: at(bar % 2 ? 2.25 : 2.5) + roll });
        play.atmosphere(studio, { time: at(0), note, duration: beats(4) });
      });

      for (const [beat, note] of ACCENTS[bar] ?? []) {
        play.pluck(studio, { time: at(beat), note, duration: 0.7, velocity: 0.6 });
      }
    },
    { tail: 3, peak: 0.5 },
  );
}
