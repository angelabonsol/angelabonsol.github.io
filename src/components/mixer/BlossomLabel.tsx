import styles from "./BlossomLabel.module.css";

/** One petal, pointing up from the center, with the notch that marks a cherry blossom. */
const PETAL = "M0 0C-7-3-8.5-11-3.6-15.4L0-13.2 3.6-15.4C8.5-11 7-3 0 0Z";
const PETAL_ANGLES = [0, 72, 144, 216, 288];
const STAMEN_ANGLES = [18, 54, 90, 126, 162, 198, 234, 270, 306, 342];

const BLOSSOMS = [
  { x: -19, y: -22, turn: 12, scale: 1.02 },
  { x: 12, y: -29, turn: 40, scale: 0.72 },
  { x: 25, y: 12, turn: -14, scale: 0.94 },
  { x: -26, y: 14, turn: 30, scale: 0.68 },
  { x: 2, y: 29, turn: 5, scale: 0.8 },
];
const BUDS = [
  { x: 31, y: -13, turn: 50 },
  { x: -37, y: -5, turn: -70 },
  { x: -14, y: 35, turn: 200 },
];
const LEAVES = [
  { x: -4, y: -31, turn: -30 },
  { x: 33, y: -3, turn: 100 },
  { x: -34, y: 4, turn: -110 },
  { x: 17, y: 27, turn: 130 },
];
const place = (x: number, y: number, turn: number, scale = 1) =>
  `translate(${x} ${y}) rotate(${turn}) scale(${scale})`;

/** An original drawing of a ring of cherry blossoms, made of a few repeated shapes. */
export function BlossomLabel() {
  return (
    <svg className={styles.label} viewBox="-50 -50 100 100" aria-hidden="true">
      <circle r="50" className={styles.paper} />
      <circle r="46.5" className={styles.ring} />
      <path
        className={styles.branch}
        d="M-38 24C-39 6-36-14-20-25S14-38 27-22 36 8 27 20 6 38-9 34"
      />
      <path className={styles.twig} d="M22-27 31-13M-35-10-37-5M-3 35-14 35" />
      {LEAVES.map(({ x, y, turn }) => (
        <path
          key={`${x} ${y}`}
          transform={place(x, y, turn)}
          className={styles.leaf}
          d="M0 0C-3.4-3-3.2-8 0-11 3.2-8 3.4-3 0 0Z"
        />
      ))}
      {BUDS.map(({ x, y, turn }) => (
        <path
          key={`${x} ${y}`}
          transform={place(x, y, turn)}
          className={styles.bud}
          d="M0 0C-3.4-1.6-3-6 0-7.6 3-6 3.4-1.6 0 0Z"
        />
      ))}
      {BLOSSOMS.map(({ x, y, turn, scale }) => (
        <g key={`${x} ${y}`} transform={place(x, y, turn, scale)}>
          {PETAL_ANGLES.map((angle) => (
            <path key={angle} transform={`rotate(${angle})`} className={styles.petal} d={PETAL} />
          ))}
          {STAMEN_ANGLES.map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path className={styles.stamen} d="M0-1.5V-6" />
              <circle cy="-6.6" r="0.75" className={styles.pollen} />
            </g>
          ))}
          <circle r="1.7" className={styles.heart} />
        </g>
      ))}
    </svg>
  );
}
