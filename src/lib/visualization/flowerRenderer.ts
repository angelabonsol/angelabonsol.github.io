import type { Flower, FlowerLayer } from "@/types/visualization";
import { bloom, shapeLayer } from "./audioMapping";
import {
  DECK_A_PALETTE,
  DECK_B_PALETTE,
  layerBalance,
  mixPalettes,
  PEARL,
  toCss,
} from "./colorInterpolation";
import { QUALITY, ROSE_K } from "./constants";
import { petalLean, shapePetal } from "./roseCurve";

/** Layers share this many colors, from the center outward. */
const COLOR_BANDS = 4;
/**
 * Width and height of the small copy used for the glow. Much smaller would be slower: Chrome
 * keeps tiny canvases off the graphics card and would have to copy pixels back every frame.
 */
const HALO_SIZE = 192;
/** The copy is laid down several times, slightly apart, which softens it. */
const HALO_OFFSETS = [
  [-1.6, 0],
  [1.6, 0],
  [0, -1.6],
  [0, 1.6],
] as const;
/** Sizes of the slim curves inside the petals, which appear with treble. */
const VEINS = [0.94, 0.78, 0.62] as const;
/** Close to the slimmest petal that `shapePetal` allows. */
const VEIN_HARMONIC = 0.3;

/**
 * Draws the flower on a canvas. All drawing happens in units where 1 is half the display, so
 * gradients survive a resize and are rebuilt only when the color changes.
 */
export class FlowerRenderer {
  private readonly context: CanvasRenderingContext2D;
  private readonly layer: FlowerLayer = {
    depth: 0,
    scale: 0,
    rotation: 0,
    bow: 0,
    twist: 0,
    harmonic: 0,
    opacity: 0,
  };
  private readonly halo: CanvasRenderingContext2D;
  private steps = 0;
  /** θ and cos(kθ) for every point of a curve. */
  private angles = new Float32Array(0);
  private cosines = new Float32Array(0);
  private strokes: CanvasGradient[] = [];
  private glow: CanvasGradient | null = null;
  private colorStep = -1;

  constructor(context: CanvasRenderingContext2D) {
    this.context = context;
    const halo = document.createElement("canvas");
    halo.width = HALO_SIZE;
    halo.height = HALO_SIZE;
    this.halo = halo.getContext("2d")!;
    this.halo.globalCompositeOperation = "copy";
    this.halo.imageSmoothingQuality = "high";
  }

  draw(flower: Flower, { layers, steps }: (typeof QUALITY)[number]): void {
    const { context, layer } = this;
    const { width, height } = context.canvas;
    const half = Math.min(width, height) / 2;
    if (half === 0) return;
    this.prepareCurve(steps);
    this.prepareColors(flower.balance);

    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, width, height);
    context.setTransform(half, 0, 0, half, width / 2, height / 2);
    // Overlapping lines add up like light.
    context.globalCompositeOperation = "lighter";
    const wire = Math.max(1, half / 150) / half;

    for (let i = 0; i < layers; i++) {
      shapeLayer(flower, i, layers, layer);
      const band = Math.round(layer.depth * (COLOR_BANDS - 1));
      context.strokeStyle = this.strokes[band]!;
      this.trace(layer);

      // The largest petals are faintly filled, like tissue between the wires.
      if (i >= layers - 2) {
        context.fillStyle = this.strokes[band]!;
        context.globalAlpha = 0.09 * flower.brightness * (1 + flower.level);
        context.fill();
      }
      context.lineWidth = wire;
      context.globalAlpha = layer.opacity;
      context.stroke();
    }

    if (flower.treble > 0.02) this.drawVeins(flower, layers, wire);

    this.addGlow(0.4 + 0.35 * flower.level);

    context.setTransform(half, 0, 0, half, width / 2, height / 2);
    const size = 0.2 + 0.1 * bloom(flower);
    context.globalAlpha = flower.brightness * (0.6 + 0.4 * flower.bass);
    context.fillStyle = this.glow!;
    context.scale(size, size);
    context.fillRect(-1, -1, 2, 2);
  }

  /** Slim curves along the middle of each petal, visible only while there is treble. */
  private drawVeins(flower: Flower, layers: number, wire: number): void {
    const { context, layer } = this;
    context.strokeStyle = this.strokes[COLOR_BANDS - 1]!;
    context.lineWidth = wire;
    shapeLayer(flower, layers - 1, layers, layer);
    const petalSize = layer.scale;
    layer.harmonic = VEIN_HARMONIC;
    layer.bow = 0;
    VEINS.forEach((size, i) => {
      layer.scale = petalSize * size;
      this.trace(layer);
      const shimmer = 0.75 + 0.25 * Math.sin(flower.time * 7 + i * 2);
      context.globalAlpha = 0.75 * flower.treble * shimmer * flower.brightness;
      context.stroke();
    });
  }

  /** Smooth curves between points look round with half as many points as straight lines. */
  private trace(layer: FlowerLayer): void {
    const { context, angles, cosines, steps } = this;
    let previousX = 0;
    let previousY = 0;
    context.beginPath();
    for (let i = -1; i <= steps; i++) {
      const index = (i + steps) % steps;
      const petal = shapePetal(cosines[index]!, layer.harmonic);
      const lean = petalLean(Math.abs(petal), layer.bow, layer.twist);
      const angle = angles[index]! + layer.rotation + lean;
      const r = layer.scale * petal;
      const x = r * Math.cos(angle);
      const y = r * Math.sin(angle);
      const middleX = (previousX + x) / 2;
      const middleY = (previousY + y) / 2;
      if (i === 0) context.moveTo(middleX, middleY);
      else if (i > 0) context.quadraticCurveTo(previousX, previousY, middleX, middleY);
      previousX = x;
      previousY = y;
    }
    context.closePath();
  }

  /**
   * Shrinks the drawing and lays it back over itself, enlarged. The blur of enlarging is the
   * glow. One small copy costs far less than a wide faint stroke along every curve.
   */
  private addGlow(strength: number): void {
    const { context, halo } = this;
    const { canvas } = context;
    halo.drawImage(canvas, 0, 0, HALO_SIZE, HALO_SIZE);
    context.setTransform(canvas.width / HALO_SIZE, 0, 0, canvas.height / HALO_SIZE, 0, 0);
    context.globalAlpha = strength / HALO_OFFSETS.length;
    for (const [x, y] of HALO_OFFSETS) context.drawImage(halo.canvas, x, y);
  }

  private prepareCurve(steps: number): void {
    if (steps === this.steps) return;
    this.steps = steps;
    this.angles = Float32Array.from({ length: steps }, (_, i) => (i / steps) * 2 * Math.PI);
    this.cosines = this.angles.map((theta) => Math.cos(ROSE_K * theta));
  }

  private prepareColors(balance: number): void {
    const colorStep = Math.round(balance * 100);
    if (colorStep === this.colorStep) return;
    this.colorStep = colorStep;

    this.strokes = Array.from({ length: COLOR_BANDS }, (_, band) => {
      const amount = layerBalance(balance, band / (COLOR_BANDS - 1));
      const { deep, middle, soft } = mixPalettes(DECK_A_PALETTE, DECK_B_PALETTE, amount);
      const gradient = this.context.createRadialGradient(0, 0, 0, 0, 0, 0.95);
      // Every curve crosses the center, so lines start faint there to keep it from burning out.
      gradient.addColorStop(0, toCss(deep, 0.1));
      gradient.addColorStop(0.3, toCss(deep, 0.75));
      gradient.addColorStop(0.65, toCss(middle, 1));
      gradient.addColorStop(1, toCss(soft, 1));
      return gradient;
    });

    const { deep, soft } = mixPalettes(DECK_A_PALETTE, DECK_B_PALETTE, balance);
    this.glow = this.context.createRadialGradient(0, 0, 0, 0, 0, 1);
    this.glow.addColorStop(0, toCss(PEARL, 1));
    this.glow.addColorStop(0.12, toCss(PEARL, 0.85));
    this.glow.addColorStop(0.3, toCss(soft, 0.35));
    this.glow.addColorStop(1, toCss(deep, 0));
  }
}
