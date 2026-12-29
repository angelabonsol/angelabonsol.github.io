"use client";

import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import styles from "./MathTabs.module.css";

interface MathTabsProps {
  /** The id of the heading that names the tabs. */
  labelledBy: string;
  tabs: readonly { id: string; title: string; content: ReactNode }[];
}

/**
 * Tabs with arrow keys, Home and End. Every panel stays on the page, so a demonstration keeps
 * its state, and nothing here touches the mixer.
 */
export function MathTabs({ labelledBy, tabs }: MathTabsProps) {
  const [selected, setSelected] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const select = (index: number) => {
    setSelected(index);
    const list = listRef.current;
    const tab = list?.children[index] as HTMLElement | undefined;
    if (!list || !tab) return;
    tab.focus({ preventScroll: true });
    // Centers the topic where the list scrolls sideways, without moving the page.
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2 });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
  };

  return (
    <div>
      <div
        ref={listRef}
        role="tablist"
        aria-labelledby={labelledBy}
        className={styles.list}
        onKeyDown={onKeyDown}
      >
        {tabs.map(({ id, title }, index) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`math-${id}`}
            aria-controls={`math-${id}-panel`}
            aria-selected={index === selected}
            tabIndex={index === selected ? 0 : -1}
            className={styles.tab}
            onClick={() => select(index)}
          >
            <span className={styles.number}>{String(index + 1).padStart(2, "0")} — </span>
            {title}
          </button>
        ))}
      </div>
      {tabs.map(({ id, content }, index) => (
        <div
          key={id}
          role="tabpanel"
          id={`math-${id}-panel`}
          aria-labelledby={`math-${id}`}
          tabIndex={0}
          hidden={index !== selected}
          className={styles.panel}
        >
          {content}
        </div>
      ))}
    </div>
  );
}
