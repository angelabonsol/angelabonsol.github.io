"use client";

import { type RefObject, useRef, useState } from "react";
import { useMixerControls } from "@/hooks/useMixerControls";
import { useMixerKeyboard } from "@/hooks/useMixerKeyboard";
import { DECK_A, DECK_B, DEFAULT_CROSSFADE, DEFAULT_VOLUME } from "@/lib/mixer/constants";
import type { MixerAction } from "@/lib/mixer/keyboardShortcuts";
import type { DeckId, DeckInfo, RecordHandle } from "@/types/mixer";
import { AudioProblem } from "./AudioProblem";
import { Crossfader } from "./Crossfader";
import { Deck } from "./Deck";
import styles from "./DJConsole.module.css";
import { KeyboardControls } from "./KeyboardControls";
import { MixerDisplay } from "./MixerDisplay";
import { MotionToggle } from "./MotionToggle";
import { SoundToggle } from "./SoundToggle";

/** How far one press of a volume button turns the knob. */
const VOLUME_STEP = 0.1;

const NO_HITS = { a: [0, 0, 0, 0], b: [0, 0, 0, 0] };

export function DJConsole({ introduction }: { introduction: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const recordA = useRef<RecordHandle>(null);
  const recordB = useRef<RecordHandle>(null);
  const { state, engine } = useMixerControls(rootRef);
  const [padHits, setPadHits] = useState<Record<DeckId, number[]>>(NO_HITS);
  const [keyboardEnabled, setKeyboardEnabled] = useState(false);

  const hitPad = (id: DeckId, pad: number) => {
    setPadHits((hits) => ({
      ...hits,
      [id]: hits[id].map((count, i) => (i === pad ? count + 1 : count)),
    }));
    void engine.triggerPad(id, pad);
  };
  const getRecord = (id: DeckId) => (id === "a" ? recordA : recordB).current;

  const onAction = (action: MixerAction) => {
    switch (action.type) {
      case "play":
        return engine.togglePlaying(action.deck);
      case "pad":
        return hitPad(action.deck, action.pad);
      case "scratch":
        return getRecord(action.deck)?.spin(action.direction);
      case "crossfade":
        return engine.setCrossfade(
          Math.round((engine.getState().crossfade + action.change) * 100) / 100,
        );
      case "center":
        return engine.setCrossfade(DEFAULT_CROSSFADE);
      case "mute":
        return engine.toggleSound();
      case "exit":
        return setKeyboardEnabled(false);
    }
  };
  const onActionEnd = (action: MixerAction) => {
    if (action.type === "scratch") getRecord(action.deck)?.release();
  };
  useMixerKeyboard(keyboardEnabled, onAction, onActionEnd);

  const renderDeck = (deck: DeckInfo, recordRef: RefObject<RecordHandle | null>) => (
    <Deck
      deck={deck}
      state={state.decks[deck.id]}
      padHits={padHits[deck.id]}
      recordRef={recordRef}
      onTogglePlaying={() => engine.togglePlaying(deck.id)}
      onVolumeChange={(volume) => engine.setVolume(deck.id, volume)}
      onPad={(pad) => hitPad(deck.id, pad)}
    />
  );

  const changeVolume = (id: DeckId, change: number) =>
    engine.setVolume(id, Math.round((engine.getState().decks[id].volume + change) * 100) / 100);
  const getDeckButtons = ({ id, name }: DeckInfo) => ({
    title: name,
    buttons: [
      { label: `Turn ${name} down`, onPress: () => changeVolume(id, -VOLUME_STEP) },
      { label: `Turn ${name} up`, onPress: () => changeVolume(id, VOLUME_STEP) },
      { label: `Spin ${name} back`, onPress: () => getRecord(id)?.nudge(-1) },
      { label: `Spin ${name} forward`, onPress: () => getRecord(id)?.nudge(1) },
    ],
  });
  const resetButtons = {
    title: "Reset",
    buttons: [
      { label: "Center crossfader", onPress: () => engine.setCrossfade(DEFAULT_CROSSFADE) },
      {
        label: "Reset volumes",
        onPress: () => {
          engine.setVolume("a", DEFAULT_VOLUME);
          engine.setVolume("b", DEFAULT_VOLUME);
        },
      },
    ],
  };

  return (
    <div ref={rootRef} className={styles.root}>
      <div className={styles.introduction}>
        <p>{introduction}</p>
        <div className={styles.toggles}>
          <SoundToggle on={state.soundOn} onToggle={() => engine.toggleSound()} />
          <MotionToggle />
        </div>
      </div>
      <AudioProblem problem={state.problem} onRetry={() => engine.retry()} />
      <div className={styles.console} role="group" aria-label="DJ console">
        <div className={styles.surface}>
          {renderDeck(DECK_A, recordA)}
          <div className={styles.display}>
            <MixerDisplay />
          </div>
          {renderDeck(DECK_B, recordB)}
          <div className={styles.fader}>
            <Crossfader value={state.crossfade} onChange={(value) => engine.setCrossfade(value)} />
          </div>
        </div>
      </div>
      <KeyboardControls
        enabled={keyboardEnabled}
        onEnabledChange={setKeyboardEnabled}
        buttonGroups={[getDeckButtons(DECK_A), resetButtons, getDeckButtons(DECK_B)]}
      />
    </div>
  );
}
