# Accessibility

Target: WCAG 2.2, level AA. Automated tools find only some problems, so this page keeps automated
results, checks done by hand in code and browsers, and checks nobody has done yet apart.

## How each part works

| Part | How it works |
| --- | --- |
| Structure | One `h1`, no skipped heading levels, `header`, `nav`, `main` and `footer` landmarks, a skip link |
| Mobile menu | A button that states whether it is open. Escape closes it and focus returns to the button |
| Journey | Each entry is a button inside a heading that states whether it is open |
| Volume knobs | A range input: arrow keys, Home, End, Delete to reset. Announced as a percentage |
| Crossfader | A range input. Click or tap anywhere on the track, or use arrow keys |
| Pads, play | Ordinary buttons with full names, such as "Deck A pad 1, Kick" |
| Records | Hidden from screen readers. The same actions are buttons under "Keyboard and button controls" |
| Flower | Hidden from screen readers, and never announces changes. The math section describes it in text |
| Math topics | Tabs: arrow keys, Home and End move between them, and each demonstration is a range input |
| Gallery | A list with a name and position for each photo, previous and next buttons, and arrow keys |
| Lightbox | A native dialog: focus stays inside, Escape closes, and focus returns to the photo |
| Footer record | A link named "Return to the interactive music mixer" |
| Audio | Silent until asked. Sound on or off is a switch beside the mixer |

## Gestures always have an alternative (2.5.1, 2.5.7)

| Gesture | Without dragging |
| --- | --- |
| Spin a record | "Spin Deck A back" and "forward" buttons, or the keyboard |
| Turn a volume knob | "Turn Deck A down" and "up" buttons, or arrow keys |
| Move the crossfader | Tap the track, or arrow keys |
| Double-tap to reset | "Center crossfader" and "Reset volumes" buttons, or Delete |
| Swipe the gallery | Previous and next buttons, thumbnails, or arrow keys |

## Motion (2.2.2, 2.3.3)

- The **Motion** switch beside the mixer stops the flower and every record, including the one in the
  footer. The music keeps playing. Turning a record by hand still works.
- If the device asks for reduced motion, everything starts still and the switch is not shown. The
  flower then changes only when a control changes.
- Nothing flashes.

## Color contrast

| Color | On white | On blush | Used for |
| --- | --- | --- | --- |
| Ink `#141214` | 18.6:1 | 15.0:1 | Text |
| Rose `#b92048` | 6.2:1 | 5.0:1 | Wordmark, links, focus rings, active navigation |

The pink wordmark used to be the one automated finding. It is rose now, which passes.
