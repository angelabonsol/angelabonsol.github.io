import { Disclosure } from "@/components/ui/Disclosure";
import { SHORTCUT_GROUPS } from "@/lib/mixer/keyboardShortcuts";
import styles from "./KeyboardControls.module.css";

interface ButtonGroup {
  title: string;
  buttons: readonly { label: string; onPress: () => void }[];
}

interface KeyboardControlsProps {
  enabled: boolean;
  onEnabledChange: (enabled: boolean) => void;
  /** The gestures that otherwise need dragging or a double tap. */
  buttonGroups: readonly ButtonGroup[];
}

export function KeyboardControls({ enabled, onEnabledChange, buttonGroups }: KeyboardControlsProps) {
  return (
    <Disclosure title="Keyboard and button controls" quiet>
      <div className={styles.content}>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          className={styles.switch}
          onClick={() => onEnabledChange(!enabled)}
        >
          <span className={styles.track} />
          Play with the keyboard
        </button>
        <div className={styles.groups} data-enabled={enabled}>
          {SHORTCUT_GROUPS.map(({ title, shortcuts }) => (
            <section key={title}>
              <h3 className={styles.title}>{title}</h3>
              <dl className={styles.shortcuts}>
                {shortcuts.map(({ key, cap, description }) => (
                  <div key={key}>
                    <dt>
                      <kbd>{cap}</kbd>
                    </dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className={styles.groups}>
          {buttonGroups.map(({ title, buttons }) => (
            <div key={title} role="group" aria-label={title} className={styles.buttons}>
              {buttons.map(({ label, onPress }) => (
                <button key={label} type="button" className={styles.button} onClick={onPress}>
                  {label}
                </button>
              ))}
            </div>
          ))}
        </div>
        <p className={styles.note}>
          On a knob or the crossfader, arrow keys adjust it and Delete resets it. So does a double
          tap.
        </p>
      </div>
    </Disclosure>
  );
}
