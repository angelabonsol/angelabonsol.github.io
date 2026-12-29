# The flower

The mixer's display draws a rose curve on a 2D canvas and moves it with the music.

## From sound to picture

```
analyser (master signal, after mute) ─┐
shared audio clock ───────────────────┼→ updateFlower → Flower → FlowerRenderer → canvas
crossfader, volumes, Sound switch ────┘   (smoothing)   (numbers)   (drawing)
```

| File | Role |
| --- | --- |
| `lib/audio/AudioAnalyser` | Reads band levels and loudness into reused arrays |
| `lib/visualization/audioMapping` | Turns readings into the flower's motion, with no browser code |
| `lib/visualization/roseCurve` | Polar conversion, petal count and petal shape |
| `lib/visualization/colorInterpolation` | Deck palettes and blending |
| `lib/visualization/flowerRenderer` | Drawing |
| `lib/visualization/constants` | Everything worth tuning |
| `hooks/useFlowerVisualizer` | The animation loop, sizing and when to draw |

## What moves what

| Input | Effect |
| --- | --- |
| Bass, 20–250 Hz | Petals open; the center brightens |
| Midrange, 250–2,000 Hz | Petals bow, curl and slim; layers spread |
| Treble, 2,000–12,000 Hz | Fine veins appear inside the petals and shimmer |
| Loudness (RMS) | Line brightness and glow |
| Sudden rise in loudness | A ripple from the center to the tips |
| The beat, from the audio clock | A small pulse, multiplied by loudness, so silence never pulses |
| Crossfader and volumes | Pink for Deck A, lavender for Deck B, by the power each one sends |

| State | Behavior |
| --- | --- |
| Before playing | Complete flower, breathing by 1% |
| Paused | Opening, turning and brightness ease back to rest |
| Muted | Dim, turning slowly; the analyser hears silence, so nothing pulses |
| Reduced motion, or Motion switched off | One still drawing, redrawn only when color or brightness changes |
| No sound yet | Every second frame is skipped, because the flower only breathes |

## The math

- Rose curve: `r = a cos(kθ)`, with `k = 4` for eight petals.
- Petal shape: `cos(kθ) + h cos(3kθ)`, divided by `1 + h`. Because `cos(3u) = 4cos³(u) − 3cos(u)`,
  the sum is `cos(kθ)` times a factor that stays positive for `−1 < h < 1/3`. The curve is
  therefore zero in the same places, and the petals can change shape but not number.
- Pairs of curves bow apart along a petal and meet at the tip. If the tips separated, eight
  petals would look like sixteen.
- Smoothing: `next = target + (current − target) × e^(−seconds ÷ response)`. The result is the
  same at any frame rate.
- FFT bins are `sample rate ÷ FFT size` apart: about 21.5 Hz at 44,100 Hz.

## Speed

- One animation loop, which stops when the display is off screen or the tab is hidden.
- The glow is one 192-pixel copy of the drawing, enlarged over itself. Wide strokes along every
  curve looked similar and more than halved the frame rate.
- Curves use 192 points joined by quadratic curves.
- Below about 28 frames per second, detail drops from 20 layers to 16, then 12. It returns to
  full when the display next comes into view.
- Pixel ratio is capped at 2.

## Tuning

Change `RESPONSE` for how quickly the flower reacts, `SIGNAL_RANGES` if you replace the audio,
`SPIN_SPEED` for turning, and `bloom` and `shapeLayer` for how far things move. A test fails if
petals could leave the display.
