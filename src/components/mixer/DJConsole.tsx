"use client";

import { useRef } from "react";
import { useMixerControls } from "@/hooks/useMixerControls";
import { DECK_A, DECK_B } from "@/lib/mixer/constants";
import type { DeckInfo } from "@/types/mixer";
import { AudioProblem } from "./AudioProblem";
import { Crossfader } from "./Crossfader";
import { Deck } from "./Deck";
import styles from "./DJConsole.module.css";
import { MixerDisplay } from "./MixerDisplay";
import { SoundToggle } from "./SoundToggle";

export function DJConsole({ introduction }: { introduction: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { state, engine } = useMixerControls(rootRef);

  const renderDeck = (deck: DeckInfo) => (
    <Deck
      deck={deck}
      state={state.decks[deck.id]}
      onTogglePlaying={() => engine.togglePlaying(deck.id)}
      onVolumeChange={(volume) => engine.setVolume(deck.id, volume)}
      onPad={(pad) => void engine.triggerPad(deck.id, pad)}
    />
  );

  return (
    <div ref={rootRef} className={styles.root}>
      <div className={styles.introduction}>
        <p>{introduction}</p>
        <SoundToggle on={state.soundOn} onToggle={() => engine.toggleSound()} />
      </div>
      <AudioProblem problem={state.problem} onRetry={() => engine.retry()} />
      <div className={styles.console} role="group" aria-label="DJ console">
        <div className={styles.surface}>
          {renderDeck(DECK_A)}
          <div className={styles.display}>
            <MixerDisplay />
          </div>
          {renderDeck(DECK_B)}
          <div className={styles.fader}>
            <Crossfader value={state.crossfade} onChange={(value) => engine.setCrossfade(value)} />
          </div>
        </div>
      </div>
    </div>
  );
}
