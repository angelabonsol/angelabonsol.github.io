import styles from "./GalleryControls.module.css";

interface GalleryControlsProps {
  previousLabel: string;
  nextLabel: string;
  atStart: boolean;
  atEnd: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

/** Stays focusable at either end, so keyboard focus is never lost by reaching it. */
export function GalleryControls(props: GalleryControlsProps) {
  const { previousLabel, nextLabel, atStart, atEnd, onPrevious, onNext } = props;
  return (
    <div className={styles.controls}>
      <button type="button" aria-label={previousLabel} aria-disabled={atStart} onClick={onPrevious}>
        <Chevron path="M10 3 5 8l5 5" />
      </button>
      <button type="button" aria-label={nextLabel} aria-disabled={atEnd} onClick={onNext}>
        <Chevron path="m6 3 5 5-5 5" />
      </button>
    </div>
  );
}

function Chevron({ path }: { path: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
