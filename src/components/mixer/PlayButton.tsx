import styles from "./PlayButton.module.css";

interface PlayButtonProps {
  playing: boolean;
  /** What it plays, for example "Deck A, Pop drums". */
  label: string;
  onToggle: () => void;
}

export function PlayButton({ playing, label, onToggle }: PlayButtonProps) {
  return (
    <button
      type="button"
      className={styles.button}
      data-playing={playing}
      aria-label={`${playing ? "Pause" : "Play"} ${label}`}
      onClick={onToggle}
    >
      <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={playing ? "M6.5 5h4v14h-4zM13.5 5h4v14h-4z" : "M8 4.8v14.4L19.5 12z"} />
      </svg>
    </button>
  );
}
