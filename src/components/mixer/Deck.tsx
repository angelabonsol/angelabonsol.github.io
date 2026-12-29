import { PADS_PER_DECK } from "@/lib/mixer/constants";
import type { DeckInfo, DeckState } from "@/types/mixer";
import layout from "./DJConsole.module.css";
import { PerformancePad } from "./PerformancePad";
import { PlayButton } from "./PlayButton";
import { RotaryKnob } from "./RotaryKnob";
import { VinylRecord } from "./VinylRecord";

interface DeckProps {
  deck: DeckInfo;
  state: DeckState;
  onTogglePlaying: () => void;
  onVolumeChange: (volume: number) => void;
  onPad: (pad: number) => void;
}

const PADS = Array.from({ length: PADS_PER_DECK }, (_, i) => i);

/**
 * One deck's controls. The group has no box of its own: each part is placed directly on
 * the console's grid, so the mobile layout can move it without a second copy.
 */
export function Deck({ deck, state, onTogglePlaying, onVolumeChange, onPad }: DeckProps) {
  const { id, name, track } = deck;
  return (
    <div role="group" aria-label={`${name}, ${track}`} className={layout.deck} data-deck={id}>
      <div className={layout.vinyl}>
        <VinylRecord deck={deck} playing={state.playing} />
      </div>
      <p className={layout.name}>
        <span>{name}</span>
        <strong>{track}</strong>
      </p>
      <div className={layout.play}>
        <PlayButton playing={state.playing} label={`${name}, ${track}`} onToggle={onTogglePlaying} />
      </div>
      <div className={layout.knob}>
        <RotaryKnob label={`${name} volume`} value={state.volume} onChange={onVolumeChange} />
        <span className={layout.knobLabel} aria-hidden="true">
          Vol
        </span>
      </div>
      <div className={layout.pads}>
        {PADS.map((pad) => (
          <PerformancePad key={pad} label={`${name} pad ${pad + 1}`} onTrigger={() => onPad(pad)} />
        ))}
      </div>
    </div>
  );
}
