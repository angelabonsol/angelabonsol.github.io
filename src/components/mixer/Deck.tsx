import type { RefObject } from "react";
import type { DeckInfo, DeckState, RecordHandle } from "@/types/mixer";
import layout from "./DJConsole.module.css";
import { PerformancePad } from "./PerformancePad";
import { PlayButton } from "./PlayButton";
import { RotaryKnob } from "./RotaryKnob";
import { ValueLabel } from "./ValueLabel";
import { VinylRecord } from "./VinylRecord";

interface DeckProps {
  deck: DeckInfo;
  state: DeckState;
  /** How many times each pad has been hit. */
  padHits: readonly number[];
  recordRef: RefObject<RecordHandle | null>;
  onTogglePlaying: () => void;
  onVolumeChange: (volume: number) => void;
  onPad: (pad: number) => void;
}

/**
 * One deck's controls. The group has no box of its own: each part is placed directly on
 * the console's grid, so the mobile layout can move it without a second copy.
 */
export function Deck({
  deck,
  state,
  padHits,
  recordRef,
  onTogglePlaying,
  onVolumeChange,
  onPad,
}: DeckProps) {
  const { id, name, track, pads } = deck;
  return (
    <div role="group" aria-label={`${name}, ${track}`} className={layout.deck} data-deck={id}>
      <div className={layout.vinyl}>
        <VinylRecord deck={deck} playing={state.status === "playing"} handleRef={recordRef} />
      </div>
      <p className={layout.name}>
        <span>{name}</span>
        <strong>{track}</strong>
      </p>
      <div className={layout.play}>
        <PlayButton status={state.status} label={`${name}, ${track}`} onToggle={onTogglePlaying} />
      </div>
      <div className={layout.knob}>
        <RotaryKnob label={`${name} volume`} value={state.volume} onChange={onVolumeChange} />
        <span className={layout.knobLabel} aria-hidden="true">
          <ValueLabel label="Vol" value={state.volume} />
        </span>
      </div>
      <div className={layout.pads}>
        {pads.map((sound, pad) => (
          <PerformancePad
            key={sound}
            label={`${name} pad ${pad + 1}, ${sound}`}
            hits={padHits[pad] ?? 0}
            onTrigger={() => onPad(pad)}
          />
        ))}
      </div>
    </div>
  );
}
