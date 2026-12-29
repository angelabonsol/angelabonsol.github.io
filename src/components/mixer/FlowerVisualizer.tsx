"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { FLOWER_LAYERS, ROSE_K } from "@/lib/mixer/constants";
import { flowerLayers, roseCurve } from "@/lib/mixer/math";
import styles from "./FlowerVisualizer.module.css";

/** One curve of radius 1. Every layer is this path, scaled and turned. */
function createRosePath(): Path2D {
  const path = new Path2D();
  for (const { x, y } of roseCurve(ROSE_K)) path.lineTo(x, y);
  path.closePath();
  return path;
}

interface FlowerColors {
  inner: string;
  outer: string;
}

function drawFlower(
  context: CanvasRenderingContext2D,
  path: Path2D,
  colors: FlowerColors,
  timeMs: number,
) {
  const { width, height } = context.canvas;
  const radius = Math.min(width, height) / 2;
  const line = radius / 150;

  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, width, height);
  // Overlapping lines add up like light.
  context.globalCompositeOperation = "lighter";

  for (const layer of flowerLayers(FLOWER_LAYERS, timeMs)) {
    const size = radius * layer.scale;
    context.setTransform(size, 0, 0, size, width / 2, height / 2);
    context.rotate(layer.rotation);
    context.strokeStyle = layer.depth < 0.45 ? colors.inner : colors.outer;
    // A wide faint stroke is the glow; a thin one is the wire.
    context.lineWidth = (line * 7) / size;
    context.globalAlpha = layer.opacity * 0.09;
    context.stroke(path);
    context.lineWidth = line / size;
    context.globalAlpha = layer.opacity;
    context.stroke(path);
  }
}

export function FlowerVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const path = createRosePath();
    const css = getComputedStyle(canvas);
    const colors = {
      inner: css.getPropertyValue("--mixer-lavender").trim(),
      outer: css.getPropertyValue("--mixer-glow").trim(),
    };
    let frame = 0;

    const draw = (time: number) => drawFlower(context, path, colors, reducedMotion ? 0 : time);
    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resizeObserver = new ResizeObserver(() => {
      const density = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * density);
      canvas.height = Math.round(canvas.clientHeight * density);
      draw(performance.now());
    });
    resizeObserver.observe(canvas);

    // Draws only while the display is on screen.
    const visibility = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      if (entries.at(-1)?.isIntersecting && !reducedMotion) frame = requestAnimationFrame(loop);
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      role="img"
      aria-label="A glowing eight-petal flower drawn from a rose curve"
    />
  );
}
