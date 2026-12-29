"use client";

import { useRef } from "react";
import { useFlowerVisualizer } from "@/hooks/useFlowerVisualizer";
import styles from "./FlowerVisualizer.module.css";

export function FlowerVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useFlowerVisualizer(canvasRef);
  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      role="img"
      aria-label="A glowing eight-petal flower, drawn from a rose curve, that moves with the music"
    />
  );
}
