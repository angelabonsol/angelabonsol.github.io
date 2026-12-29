import * as play from "./instruments";
import { renderSound } from "./render";

/**
 * One-shots. The pitched ones use notes shared by most of the loop's chords, so they fit
 * whenever they are played.
 */
export const renderKick = () =>
  renderSound((studio) => play.kick(studio, { time: 0 }), { seconds: 0.8, peak: 0.8 });

export const renderClap = () =>
  renderSound((studio) => play.clap(studio, { time: 0 }), { seconds: 1, peak: 0.65 });

export const renderHat = () =>
  renderSound((studio) => play.hat(studio, { time: 0, pan: 0 }, 0.09), { seconds: 0.4, peak: 0.4 });

export const renderPercussion = () =>
  renderSound(
    (studio) => {
      play.woodblock(studio, { time: 0, pan: -0.2 }, 1.12);
      play.woodblock(studio, { time: 0.1, pan: 0.2, velocity: 0.8 }, 0.84);
    },
    { seconds: 0.9, peak: 0.6 },
  );

/** E♭, F, G and B♭. */
export const renderPianoChord = () =>
  renderSound(
    (studio) => {
      [63, 65, 67, 70].forEach((note, i) => {
        play.electricPiano(studio, { time: i * 0.012, note, duration: 1.8, pan: i * 0.2 - 0.3 });
      });
    },
    { seconds: 2.6, peak: 0.6 },
  );

/** G. */
export const renderPluck = () =>
  renderSound((studio) => play.pluck(studio, { time: 0, note: 79, duration: 0.7, pan: 0 }), {
    seconds: 1.6,
    peak: 0.5,
  });

/** High B♭. */
export const renderBell = () =>
  renderSound((studio) => play.bell(studio, { time: 0, note: 82, duration: 1.6 }), {
    seconds: 2.6,
    peak: 0.45,
  });

export const renderSweep = () =>
  renderSound(
    (studio) => {
      play.sweep(studio, { time: 0 });
      for (const note of [63, 70]) play.atmosphere(studio, { time: 0, note, duration: 1.8 });
    },
    { seconds: 3.2, peak: 0.45 },
  );
