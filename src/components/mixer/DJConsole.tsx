"use client";

import { useMixerControls } from "@/hooks/useMixerControls";
import { DECK_A, DECK_B } from "@/lib/mixer/constants";
import type { DeckInfo } from "@/types/mixer";
import { Crossfader } from "./Crossfader";
import { Deck } from "./Deck";
import styles from "./DJConsole.module.css";
import { MixerDisplay } from "./MixerDisplay";
import { SoundToggle } from "./SoundToggle";

export function DJConsole({ introduction }: { introduction: string }) {
  const mixer = useMixerControls();
  const { state } = mixer;

  const renderDeck = (deck: DeckInfo) => (
    <Deck
      deck={deck}
      state={state.decks[deck.id]}
      onTogglePlaying={() => mixer.togglePlaying(deck.id)}
      onVolumeChange={(volume) => mixer.setVolume(deck.id, volume)}
      onPad={(pad) => mixer.triggerPad(deck.id, pad)}
    />
  );

  return (
    <div className={styles.root}>
      <div className={styles.introduction}>
        <p>{introduction}</p>
        <SoundToggle on={state.soundOn} onToggle={mixer.toggleSound} />
      </div>
      <div className={styles.console} role="group" aria-label="DJ console">
        <div className={styles.surface}>
          {renderDeck(DECK_A)}
          <div className={styles.display}>
            <MixerDisplay />
          </div>
          {renderDeck(DECK_B)}
          <div className={styles.fader}>
            <Crossfader value={state.crossfade} onChange={mixer.setCrossfade} />
          </div>
        </div>
      </div>
    </div>
  );
}
