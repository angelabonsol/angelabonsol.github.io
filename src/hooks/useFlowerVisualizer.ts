"use client";

import { type RefObject, useEffect } from "react";
import { audioEngine } from "@/lib/audio/AudioEngine";
import { SECONDS_PER_BEAT } from "@/lib/audio/constants";
import {
  createFlower,
  deckBalance,
  settleFlower,
  updateFlower,
} from "@/lib/visualization/audioMapping";
import { MAX_PIXEL_RATIO, QUALITY, SLOW_FRAME_MS } from "@/lib/visualization/constants";
import { FlowerRenderer } from "@/lib/visualization/flowerRenderer";
import type { MixerSnapshot } from "@/types/visualization";
import { useReducedMotion } from "./useReducedMotion";

/** Before any sound the flower only breathes, so half the frames look the same and cost less. */
const IDLE_FRAME_MS = 30;

/** Longest step the animation takes, so it does not leap after a stall. */
const MAX_FRAME_MS = 100;

function readMixer(): MixerSnapshot {
  const state = audioEngine.getState();
  const position = audioEngine.getPosition();
  return {
    levels: audioEngine.analyser?.getLevels() ?? null,
    beat: position === null ? null : position / SECONDS_PER_BEAT,
    soundOn: state.soundOn,
    balance: deckBalance(state),
  };
}

/** Draws the flower on a canvas, following the audio engine without re-rendering React. */
export function useFlowerVisualizer(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const renderer = new FlowerRenderer(context);
    const flower = createFlower(deckBalance(audioEngine.getState()));
    let quality = 0;
    let averageFrame = 16;
    let frame = 0;
    let previous: number | null = null;
    let onScreen = false;

    const draw = () => renderer.draw(flower, QUALITY[quality]!);

    const step = (now: number) => {
      const elapsed = previous === null ? 16 : now - previous;
      const idle = audioEngine.analyser === null;
      if (idle && previous !== null && elapsed < IDLE_FRAME_MS) {
        frame = requestAnimationFrame(step);
        return;
      }
      previous = now;
      // Skipped frames are not slow frames.
      if (!idle) averageFrame += (Math.min(elapsed, MAX_FRAME_MS) - averageFrame) / 60;
      if (averageFrame > SLOW_FRAME_MS && quality < QUALITY.length - 1) {
        quality++;
        averageFrame = 16;
      }
      updateFlower(flower, readMixer(), Math.min(elapsed, MAX_FRAME_MS) / 1000);
      draw();
      frame = requestAnimationFrame(step);
    };

    /** The only place the loop starts or stops, so there can never be two. */
    const updateLoop = () => {
      const shouldRun = onScreen && !document.hidden && !reducedMotion;
      if (shouldRun && frame === 0) {
        // Try full detail again: whatever slowed the page down may be over.
        quality = 0;
        averageFrame = 16;
        previous = null;
        frame = requestAnimationFrame(step);
      } else if (!shouldRun && frame !== 0) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const drawStill = () => {
      settleFlower(flower, readMixer());
      draw();
    };
    if (reducedMotion) drawStill();
    const unsubscribe = reducedMotion ? audioEngine.subscribe(drawStill) : undefined;

    const resizeObserver = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      draw();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver((entries) => {
      onScreen = entries.at(-1)?.isIntersecting ?? false;
      updateLoop();
    });
    intersectionObserver.observe(canvas);
    document.addEventListener("visibilitychange", updateLoop);

    return () => {
      cancelAnimationFrame(frame);
      unsubscribe?.();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", updateLoop);
    };
  }, [canvasRef, reducedMotion]);
}
