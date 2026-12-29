# Audio

Everything is original and synthesized in the visitor's browser: 96 BPM, 4/4, eight bars,
E♭ major. There are no recordings and no audio library.

## Signal path

```
Deck A: source → start/stop envelope → live ─┐
                       scratch voice → hand ─┴→ volume → crossfader ─┐
Deck B: the same ────────────────────────────────────────────────────┼→ master bus
Pads:   source → voice gain → pad bus ───────────────────────────────┘      │
                                                                            ▼
                 speakers ← analyser ← mute ← master volume ← compressor ←──┘
```

## Files

| File in `src/lib/audio/` | Role |
| --- | --- |
| `AudioEngine` | Owns the mixer state and the one `AudioContext`; the interface talks only to this |
| `AudioTransport` | The musical position both decks share |
| `mixGraph`, `AudioDeck`, `PadPlayer` | The signal path above |
| `ScratchPlayer` | Sends a record's movements to `public/worklets/scratch-processor.js`. See [dj-console.md](dj-console.md) |
| `AudioAnalyser` | Signal readings for visuals |
| `sources` | Which sound each deck and pad plays |
| `loops`, `pads`, `instruments`, `render` | The synthesizer: the music, the sounds, and rendering to memory |
| `math`, `constants` | Formulas and numbers, with tests beside them |

## Keeping time

Nothing counts beats. The transport stores the audio clock time at which position 0 happened, and

```
position = (current time − origin) mod 20 seconds
```

A deck that starts late begins at that position. With both paused, the position is saved and the
origin moves on the next start. Each loop repeats inside the audio system, at an exact sample, so
a busy page cannot delay it and errors cannot build up.

## Starting and stopping

- The synthesizer is a separate download. It arrives, and sounds are rendered, once the page has
  loaded and the console is near the screen. This needs no permission and plays nothing.
- The `AudioContext` is created by the first play or pad press, as browsers require.
- A deck is `playing` only after its source has been started. Until then it is `loading`.
- The first sound turns Sound on. After that, or after any use of the switch, only the switch
  changes it.
- If the browser refuses, or the device interrupts, the decks stop and the page offers a retry.

## Using your own audio

1. Export the loop at 96 BPM, exactly eight bars: 20.000 seconds. To suit the other deck, use
   E♭ major or C minor.
2. Prefer WAV. MP3 can add a little silence at the start, which puts the loop behind the beat.
   A 20-second stereo WAV is about 3.5 MB.
3. Put it in `public/audio/`, for example `public/audio/drums.wav`.
4. In `src/lib/audio/sources.ts`, change that deck's entry in `LOOP_SOURCES`:

   ```ts
   a: fromFile("/audio/drums.wav"),
   ```

Pads work the same way through `PAD_SOURCES`, at any length. Match the synthesized levels: loop
peaks of about 0.5 to 0.85, where 1 is the maximum. A loop that is too short is refused with a
message in the browser's developer console; a longer one repeats after 20 seconds. Only use audio
you made or have licensed for a public website. Then update "There are no recordings here" in
`src/content/music.ts`, and the deck and pad names in `src/lib/mixer/constants.ts`.

## Signal data for visuals

`audioEngine.analyser` is `null` unless audio is running. `getLevels()` returns loudness, bass,
midrange and treble, and `audioEngine.getPosition()` returns seconds into the loop. Levels refill
one object, so do not store it. [visualizer.md](visualizer.md) describes how the flower uses them.
