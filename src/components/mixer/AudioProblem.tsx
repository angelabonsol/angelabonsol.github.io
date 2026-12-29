import type { MixerState } from "@/types/mixer";
import styles from "./AudioProblem.module.css";

const MESSAGES = {
  failed: "Sound couldn’t start.",
  interrupted: "Your device paused the sound.",
};

interface AudioProblemProps {
  problem: MixerState["problem"];
  onRetry: () => void;
}

export function AudioProblem({ problem, onRetry }: AudioProblemProps) {
  // The empty region stays on the page so screen readers announce a message added to it.
  return (
    <div role="alert" className={styles.region}>
      {problem && (
        <p className={styles.problem}>
          {MESSAGES[problem]}
          <button type="button" className={styles.retry} onClick={onRetry}>
            {problem === "failed" ? "Try again" : "Resume"}
          </button>
        </p>
      )}
    </div>
  );
}
