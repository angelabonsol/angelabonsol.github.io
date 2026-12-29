import styles from "./SoundToggle.module.css";

interface SoundToggleProps {
  on: boolean;
  onToggle: () => void;
}

/** Master mute. Announced as a switch named "Sound" that is on or off. */
export function SoundToggle({ on, onToggle }: SoundToggleProps) {
  return (
    <button type="button" role="switch" aria-checked={on} className={styles.toggle} onClick={onToggle}>
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 7.5h3L10 4v12l-4-3.5H3z" />
        <path d={on ? "M13 7.5a3.6 3.6 0 0 1 0 5M15.3 5a7 7 0 0 1 0 10" : "m13.5 8 4 4m0-4-4 4"} />
      </svg>
      <span>
        Sound <span aria-hidden="true">{on ? "on" : "off"}</span>
      </span>
    </button>
  );
}
