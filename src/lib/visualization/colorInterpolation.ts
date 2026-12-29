import type { Rgb } from "@/types/visualization";

export interface Palette {
  deep: Rgb;
  middle: Rgb;
  soft: Rgb;
}

export function hexToRgb(hex: string): Rgb {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

export const PEARL = hexToRgb("#fff4fa");

/** Hot pink, rose and blush. */
export const DECK_A_PALETTE: Palette = {
  deep: hexToRgb("#ff69b4"),
  middle: hexToRgb("#ff85b3"),
  soft: hexToRgb("#ffb6d5"),
};

/** Purple, lilac and lavender. */
export const DECK_B_PALETTE: Palette = {
  deep: hexToRgb("#a87bff"),
  middle: hexToRgb("#c49cff"),
  soft: hexToRgb("#dab8ff"),
};

const toLight = (channel: number) => (channel / 255) ** 2.2;
const fromLight = (light: number) => Math.round(255 * light ** (1 / 2.2));

/**
 * Blends two colors as light. Screen values are not proportional to light, so averaging them
 * directly would make the middle of the blend look dull.
 */
export function mixColors(from: Rgb, to: Rgb, amount: number): Rgb {
  const t = Math.min(1, Math.max(0, amount));
  const channel = (i: 0 | 1 | 2) =>
    fromLight(toLight(from[i]) * (1 - t) + toLight(to[i]) * t);
  return [channel(0), channel(1), channel(2)];
}

export function mixPalettes(a: Palette, b: Palette, amount: number): Palette {
  return {
    deep: mixColors(a.deep, b.deep, amount),
    middle: mixColors(a.middle, b.middle, amount),
    soft: mixColors(a.soft, b.soft, amount),
  };
}

/**
 * In a balanced mix, inner layers lean to Deck B and outer ones to Deck A, so both colors can
 * be seen instead of one average. At either end of the balance every layer agrees.
 */
export function layerBalance(balance: number, depth: number): number {
  const both = 4 * balance * (1 - balance);
  return balance + (0.5 - depth) * 0.5 * both;
}

export function toCss([r, g, b]: Rgb, alpha: number): string {
  return `rgb(${r} ${g} ${b} / ${alpha})`;
}
