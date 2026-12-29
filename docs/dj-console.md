# The DJ console

A study guide to the whole console: what each part does, why it was built that way, and what it
cannot do. Shorter references: [audio.md](audio.md) for the sound engine and replacing the loops,
[visualizer.md](visualizer.md) for the flower, [decisions.md](decisions.md) for the decision log.

## In one minute

Two synthesized loops play from one shared clock. An equal-power crossfader mixes them, eight pads
play one-shot sounds, and a rose curve reacts to the master signal. Either record can be grabbed
and turned: its own audio then plays forward or backward at the speed of the hand. On release the
deck is back in time, because its normal playback never stopped. It only went silent.

There is no audio library, recording, server or image. The site is a static export.

## Who owns what

```mermaid
flowchart LR
  subgraph React
    Console[DJConsole]
    Controls[Deck, knob, pads,<br/>crossfader, play button]
    Record[VinylRecord]
    Keys[useMixerKeyboard]
  end
  Engine[AudioEngine<br/>owns the mixer state]
  Graph[Web Audio graph]
  Worklet[Scratch voices<br/>audio thread]
  Flower[Flower loop<br/>canvas]

  Controls -->|user action| Console --> Engine
  Keys --> Console
  Record -->|grab, move, release| Engine
  Engine -->|state changes| Console
  Engine --> Graph
  Engine --> Worklet --> Graph
  Graph -->|analyser readings| Flower
```

The engine is one plain TypeScript object. React subscribes to it with `useSyncExternalStore`, so
the interface can only show what is really playing. If a start fails, no button claims otherwise.

Anything that changes many times a second bypasses React: record rotation, scratch movement and
the flower. React hears only that a record was grabbed or released.

| Area | Files |
| --- | --- |
| Interface | `components/mixer/` |
| Record gestures and rotation | `hooks/useVinylScratch`, `hooks/useVinylRotation` |
| Keyboard | `hooks/useMixerKeyboard`, `lib/mixer/keyboardShortcuts` |
| Record math | `lib/mixer/vinylPhysics` |
| Engine, clock, graph, synthesis | `lib/audio/` |
| Scratch playback | `lib/audio/ScratchPlayer`, `public/worklets/scratch-processor.js` |
| Flower | `lib/visualization/`, `hooks/useFlowerVisualizer` |

## Audio routing

```mermaid
flowchart LR
  subgraph Deck["Each deck"]
    Source[Loop source] --> Envelope[Start/stop<br/>envelope] --> Live[live gain]
    Voice[Scratch voice] --> Hand[hand gain]
    Live --> Volume
    Hand --> Volume[Volume] --> Fade[Crossfade gain]
  end
  Fade --> Bus[Master bus]
  Pads[Pads] --> Bus
  Bus --> Compressor --> Master[Master volume] --> Mute --> Analyser --> Speakers
```

`live` and `hand` are opposites: one is open while the other is closed. Volume, crossfader and
mute come after both, so they apply to scratching without extra code.

The analyser comes after mute, so the flower shows what is heard, including scratches.

## The shared transport clock

JavaScript timers are late whenever the page is busy, so nothing counts beats with them. The
transport stores the audio clock time at which position 0 happened:

```
position = (AudioContext.currentTime − origin) mod 20 seconds
```

A deck that starts late begins at the current position. Each loop repeats inside the audio system,
at an exact sample. Both decks read the same clock, so they cannot drift apart.

## Equal-power crossfading

Loudness follows power, the square of the gain. With straight-line gains, the middle would be
0.5² + 0.5² = 0.5, a clear dip. The console uses a quarter circle:

```
gain A = cos(x · π/2)     gain B = sin(x · π/2)     because cos² + sin² = 1
```

At the center each deck is at 0.707, and total power is constant.

## Synthesis

Drums, bass, chords and pad sounds are built from oscillators and filtered noise. Each loop is
rendered once into memory with an `OfflineAudioContext`, one bar at a time, as the console nears
the screen. This plays nothing and needs no permission. The `AudioContext` itself is created by
the first play or pad press, as browser autoplay rules require.

## Frequency analysis and the flower

The analyser runs a Fast Fourier Transform (FFT) on 2,048 samples, which gives bands about 21.5 Hz
apart at 44.1 kHz. Bass opens the petals, midrange bends them, treble adds veins, and sudden
loudness sends out a ripple. The shape is a rose curve, `r = a cos(4θ)`, which has eight petals
because an even `k` gives `2k`. Smoothing uses elapsed time, not frames, so a phone and a fast
laptop show the same motion. Details are in [visualizer.md](visualizer.md).

## Vinyl scratching

### From pointer to angle

```
θ = atan2(y − cy, x − cx)
```

Screen y points down, so θ grows clockwise, which is also the way a record plays.

- **The jump at the left.** `atan2` goes from π to −π there. `angleDifference` always takes the
  short way round, so crossing it is a small step and not a full turn backward.
- **The spindle.** Near the center a tiny movement is a huge angle, so the inner 14% of the radius
  is ignored.
- **Leaving the record.** Pointer capture keeps sending movement to the record that was grabbed,
  even over the other deck.

### From angle to sound

A record at 33⅓ rpm makes one turn in 1.8 seconds:

```
ω normal = 33⅓ × 2π ÷ 60 ≈ 3.49 radians per second
ω = Δθ ÷ Δt
playback time = Δθ ÷ ω normal
```

One turn is therefore 1.8 seconds of music. Turning at twice normal speed plays twice as fast and
an octave higher.

Audio follows the *position* of the hand. Following its speed would add up small errors until the
sound and the label disagreed.

### Slip mode

```mermaid
sequenceDiagram
  participant H as Hand
  participant E as AudioEngine
  participant L as Normal loop
  participant V as Scratch voice
  H->>E: grab
  E->>V: start at the current position
  E->>L: fade to silence, keep running
  loop while held
    H->>E: angle changes
    E->>V: new offset in seconds
  end
  H->>E: release
  E->>V: return to normal speed, fade out
  E->>L: fade back in, already in time
```

DJs call this slip mode. The alternative was to stop the loop, scratch, then calculate where to
restart it. Keeping it running means there is nothing to correct on release, so rapid scratching
cannot accumulate an error.

The tradeoff is that a scratch cannot move a deck to a new place for good. That would mean leaving
the shared clock, and staying in time matters more here.

A paused record can be turned too. It never starts audio: it is heard only if audio is already
running, and the deck is still paused afterwards.

### The AudioWorklet

An `AudioBufferSourceNode` cannot do this job. Negative `playbackRate` is not dependable across
browsers, and its position cannot be read or set while it plays. An `AudioWorklet` runs our own
code on the audio thread, away from React and page layout.

For every output sample the voice:

1. **Spreads each movement over 30 ms.** Pointers report about 60 jumps a second. Played directly,
   they made the pitch of a steady hand wobble by 15% or more; now it stays within 4%.
2. **Follows the hand with a critically damped spring**, the fastest approach that never
   overshoots. In all, sound trails the hand by about 44 ms.
3. **Limits speed** to 6 times normal.
4. **Moves a fractional position**, forward or backward, wrapping at both ends of the loop.
5. **Interpolates.** The position usually falls between samples. A Catmull-Rom curve through the
   nearest four gives a smoother result than a straight line through two.
6. **Fades near zero speed**, because a still record is silent, and over 4 ms at every start, which
   prevents clicks.

It creates nothing while rendering, so garbage collection cannot interrupt it.

### Rotation

The Web Animations API turns each record, and its `currentTime` is the angle. While held, the hand
sets it. On release the record goes from the hand's speed back to normal, or to rest, in 250 ms.
Only the disc turns: the platter, spindle and light stay still.

### Never stuck

Pointer up, cancel, lost capture, window blur, a hidden tab, an orientation change and unmounting
all call the same `end` function, and calling it twice is harmless. If the browser suspends audio,
the engine ends the scratch as well.

## Performance

- Scratch audio runs on the audio thread. Dragging a record sends numbers and re-renders nothing.
- The flower uses one animation loop, which stops off screen and lowers its detail on slow devices.
- The worklet and its copy of the loops are created once, after the first play or pad press. Playing
  does not wait for them.
- Each scratch voice holds its own copy of its loop, about 7 MB per deck. The worklet cannot share
  the browser's copy without response headers that GitHub Pages does not allow.

## Accessibility

| Decision | Reason |
| --- | --- |
| Knobs and crossfader are real range inputs | Arrow keys, focus and screen reader values are built in |
| Dragging always has an alternative | Buttons under "Keyboard and button controls" spin records, change volume and reset controls |
| Double-tap to reset is also Delete or Backspace, and a button | Double-tapping is hard for some people and invisible to others |
| Letter shortcuts are off until switched on | They would interfere with screen readers and typing |
| Records are hidden from screen readers | A turning picture says nothing; the buttons say what they do |
| Values are not announced during a scratch | Constant announcements would bury everything else |
| Reduced motion, or the Motion switch, stops automatic movement | Records still turn by hand, and all audio works |
| `touch-action: none` only on the vinyl | A finger turns the record, and the page scrolls from everywhere else |

## Browser compatibility

Built for current Chrome, Edge, Safari and Firefox, which all support AudioWorklet, pointer events
and the Web Animations API. **Only Chrome has been tested.**

AudioWorklet needs HTTPS or localhost. Without it, both decks play normally and a grabbed record
turns silently over the music.

## Known limitations

- Sound trails the hand by about 44 ms, plus the device's own output delay. Bluetooth adds more.
- When the page itself is slow, movement arrives unevenly and the pitch of a scratch wobbles.
- There is no filter against aliasing, so very fast scratches sound slightly harsh.
- A scratch cannot permanently move a deck, by design.
- On iPhones, the ring/silent switch may mute web audio.

## How it is tested

`npm test` covers the math, the clock, the flower and the scratch voice. The voice tests load the
same file the browser uses.

Real browser checks cover gestures, touch, keyboard and layout. For the sound itself, the loop was
replaced by a tone whose pitch rises along its length. The pitch heard then reveals both the
position and the speed being played. Another check made 25 scratches across two full loops and
found the deck exactly where it would have been without them.

Software cannot judge whether scratching sounds good. That needs a person and a real phone.

## Interview questions

**Why not keep all state in React?** Audio runs whether or not React renders. With two owners, the
interface could show something that is not playing.

**How do the decks stay in sync?** They read one clock, the audio hardware's, and position is
calculated from it, never counted.

**Why does scratching not break sync?** The loop keeps running silently, so there is nothing to
bring back in line.

**Why an AudioWorklet?** Playing backward and at changing speed needs control of every sample, on a
thread the page cannot delay.

**What was the hardest bug?** Two good ones. Changing `playbackRate` every frame restarted the
record's animation, so it froze and then jumped to speed. Later, a steady hand produced a wobbling
pitch, because pointer movement arrives in steps; measuring several settings gave the 30 ms spread.

**What would you do next?** Test on real phones, filter fast scratches, and send a timestamp with
each movement to remove the remaining wobble.
