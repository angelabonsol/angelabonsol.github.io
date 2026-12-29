const paths = {
  up: "M8 13.5v-11M3.5 7 8 2.5 12.5 7",
  down: "M8 2.5v11M3.5 9 8 13.5 12.5 9",
  "up-right": "M3.5 12.5l9-9M5.5 3.5h7v7",
};

/** Drawn as SVG because some phones render the ↗ character as an emoji. */
export function Arrow({ direction }: { direction: keyof typeof paths }) {
  return (
    <svg
      width="0.8em"
      height="0.8em"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d={paths[direction]} />
    </svg>
  );
}
