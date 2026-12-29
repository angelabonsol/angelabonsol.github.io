import type { DeckId } from "@/types/mixer";

export type MixerAction =
  | { type: "play"; deck: DeckId }
  | { type: "pad"; deck: DeckId; pad: number }
  /** Turns the record for as long as the key is held. */
  | { type: "scratch"; deck: DeckId; direction: 1 | -1 }
  | { type: "crossfade"; change: number }
  | { type: "center" }
  | { type: "mute" }
  | { type: "exit" };

export interface Shortcut {
  /** The value of KeyboardEvent.key, in lowercase. */
  key: string;
  /** What is printed on the key. */
  cap: string;
  description: string;
  action: MixerAction;
}

function deckShortcuts(
  deck: DeckId,
  [play, back, forward]: readonly [string, string, string],
  pads: readonly string[],
): Shortcut[] {
  const create = (key: string, description: string, action: MixerAction) => ({
    key,
    cap: key.toUpperCase(),
    description,
    action,
  });
  return [
    create(play, "Play or pause", { type: "play", deck }),
    ...pads.map((key, pad) => create(key, `Pad ${pad + 1}`, { type: "pad", deck, pad })),
    create(back, "Hold to spin back", { type: "scratch", deck, direction: -1 }),
    create(forward, "Hold to spin forward", { type: "scratch", deck, direction: 1 }),
  ];
}

export const SHORTCUT_GROUPS: readonly { title: string; shortcuts: readonly Shortcut[] }[] = [
  { title: "Deck A", shortcuts: deckShortcuts("a", ["q", "z", "x"], ["a", "s", "d", "f"]) },
  {
    title: "Mixer",
    shortcuts: [
      {
        key: "arrowleft",
        cap: "←",
        description: "Crossfade to Deck A",
        action: { type: "crossfade", change: -0.05 },
      },
      {
        key: "arrowright",
        cap: "→",
        description: "Crossfade to Deck B",
        action: { type: "crossfade", change: 0.05 },
      },
      { key: "c", cap: "C", description: "Center the crossfader", action: { type: "center" } },
      { key: "m", cap: "M", description: "Sound on or off", action: { type: "mute" } },
      { key: "escape", cap: "Esc", description: "Turn shortcuts off", action: { type: "exit" } },
    ],
  },
  { title: "Deck B", shortcuts: deckShortcuts("b", ["p", ",", "."], ["j", "k", "l", ";"]) },
];

const ACTIONS = new Map(
  SHORTCUT_GROUPS.flatMap(({ shortcuts }) => shortcuts.map(({ key, action }) => [key, action])),
);

interface KeyPress {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
  repeat: boolean;
}

/** The focused element, as far as shortcuts care about it. */
export type FocusKind = "text" | "slider" | "other";

/** What a key press should do, or null to leave it to the browser. */
export function findAction(press: KeyPress, focus: FocusKind): MixerAction | null {
  if (press.ctrlKey || press.metaKey || press.altKey || focus === "text") return null;
  const action = ACTIONS.get(press.key.toLowerCase());
  if (!action) return null;
  // A focused slider already uses the arrow keys.
  if (action.type === "crossfade") return focus === "slider" ? null : action;
  // Holding a key must not play a pad again and again.
  return press.repeat ? null : action;
}
