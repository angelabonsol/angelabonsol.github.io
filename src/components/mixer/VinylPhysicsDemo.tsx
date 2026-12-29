"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import {
  angleDifference,
  angularVelocity,
  NORMAL_SPEED,
  playbackOffset,
  pointerAngle,
} from "@/lib/mixer/vinylPhysics";
import { smooth } from "@/lib/visualization/audioMapping";
import styles from "./Demo.module.css";
import { DemoSlider } from "./DemoSlider";

const LIMIT = 720;
const toDegrees = (radians: number) => (radians * 180) / Math.PI;

function describeDirection(speed: number): string {
  if (Math.abs(speed) < 0.05) return "Still";
  return speed > 0 ? "Forward" : "Backward";
}

/** A silent record to turn by hand or with the slider. Separate from the mixer. */
export function VinylPhysicsDemo() {
  /** Radians from the start, clockwise. */
  const [turn, setTurn] = useState(0);
  /** Relative to normal speed. */
  const [speed, setSpeed] = useState(0);
  /** The same values, for movements that arrive faster than React renders. */
  const latest = useRef({ turn: 0, speed: 0 });
  const pointer = useRef<number | null>(null);
  const lastMove = useRef(0);

  const turnTo = (next: number) => {
    const limit = (LIMIT * Math.PI) / 180;
    const clamped = Math.min(limit, Math.max(-limit, next));
    const now = performance.now();
    // After a rest, count the first movement as taking one frame, not the whole rest.
    const seconds = Math.min(0.05, (now - lastMove.current) / 1000);
    lastMove.current = now;
    const velocity = angularVelocity(clamped - latest.current.turn, seconds) / NORMAL_SPEED;
    latest.current = {
      turn: clamped,
      speed: smooth(latest.current.speed, velocity, seconds, 0.05),
    };
    setTurn(clamped);
    setSpeed(latest.current.speed);
  };

  // Without new movement, the record is still.
  useEffect(() => {
    if (speed === 0) return;
    const timer = window.setTimeout(() => {
      latest.current.speed = 0;
      setSpeed(0);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [speed, turn]);

  const readAngle = (event: PointerEvent<SVGSVGElement>) => {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    return pointerAngle(event.clientX, event.clientY, left + width / 2, top + height / 2);
  };

  const degrees = Math.round(toDegrees(turn));
  const seconds = playbackOffset(turn).toFixed(2).replace("-", "−");
  return (
    <figure className={styles.demo}>
      <svg
        className={styles.vinyl}
        viewBox="-100 -100 200 200"
        aria-hidden="true"
        onPointerDown={(event) => {
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          pointer.current = readAngle(event);
        }}
        onPointerMove={(event) => {
          if (pointer.current === null) return;
          const angle = readAngle(event);
          turnTo(latest.current.turn + angleDifference(pointer.current, angle));
          pointer.current = angle;
        }}
        onLostPointerCapture={() => {
          pointer.current = null;
        }}
      >
        <circle r="96" className={styles.disc} />
        <circle r="76" />
        <circle r="56" />
        <g transform={`rotate(${degrees})`}>
          <circle r="34" className={styles.discLabel} />
          <path d="M0 0H96" className={styles.needle} />
        </g>
        <circle r="3" className={styles.hub} />
      </svg>
      <figcaption>
        <dl className={styles.values}>
          <div>
            <dt>Angle</dt>
            <dd>{String(degrees).replace("-", "−")}°</dd>
          </div>
          <div>
            <dt>Direction</dt>
            <dd>{describeDirection(speed)}</dd>
          </div>
          <div>
            <dt>Speed</dt>
            <dd>{Math.abs(speed).toFixed(1)}× normal</dd>
          </div>
          <div>
            <dt>Sound moved</dt>
            <dd>{seconds} s</dd>
          </div>
        </dl>
      </figcaption>
      <DemoSlider
        label="Turn"
        min={-LIMIT}
        max={LIMIT}
        step={5}
        value={degrees}
        valueText={`${degrees} degrees, ${playbackOffset(turn).toFixed(2)} seconds of sound`}
        onChange={(value) => turnTo((value * Math.PI) / 180)}
      />
    </figure>
  );
}
