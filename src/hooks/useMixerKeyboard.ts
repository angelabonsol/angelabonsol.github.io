"use client";

import { useEffect, useRef } from "react";
import { findAction, type FocusKind, type MixerAction } from "@/lib/mixer/keyboardShortcuts";

function describeFocus(target: EventTarget | null): FocusKind {
  if (!(target instanceof HTMLElement)) return "other";
  if (target instanceof HTMLInputElement) {
    if (target.type === "range") return "slider";
    return ["button", "checkbox", "radio"].includes(target.type) ? "other" : "text";
  }
  return target.isContentEditable || target.matches("textarea, select") ? "text" : "other";
}

/** Listens for shortcuts only while `enabled`. `onRelease` follows a held scratch key. */
export function useMixerKeyboard(
  enabled: boolean,
  onAction: (action: MixerAction) => void,
  onRelease: (action: MixerAction) => void,
) {
  const handlers = useRef({ onAction, onRelease });
  useEffect(() => {
    handlers.current = { onAction, onRelease };
  });

  useEffect(() => {
    if (!enabled) return;
    const held = new Map<string, MixerAction>();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing) return;
      const action = findAction(event, describeFocus(event.target));
      if (!action) return;
      event.preventDefault();
      if (action.type === "scratch") held.set(event.key.toLowerCase(), action);
      handlers.current.onAction(action);
    };
    const onKeyUp = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const action = held.get(key);
      if (!action) return;
      held.delete(key);
      handlers.current.onRelease(action);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      for (const action of held.values()) handlers.current.onRelease(action);
    };
  }, [enabled]);
}
