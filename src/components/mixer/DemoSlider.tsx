import styles from "./Demo.module.css";

interface DemoSliderProps {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  /** What a screen reader says for the current value. */
  valueText: string;
  onChange: (value: number) => void;
}

export function DemoSlider({ label, valueText, onChange, ...range }: DemoSliderProps) {
  return (
    <label className={styles.slider}>
      <span>{label}</span>
      <input
        type="range"
        aria-valuetext={valueText}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        {...range}
      />
    </label>
  );
}
