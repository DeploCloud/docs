"use client";

import { useRef } from "react";

import { H, W, useSky, type Sky } from "@/lib/sky";

/** The pools of deplo.build's closing card, on a 1440x560 ground: centre, radii, colour. */
const CARD_W = 1440;
const CARD_H = 560;
const POOLS = [
  [160, 560, 380, 260, 37, 99, 235],
  [760, 600, 540, 280, 124, 58, 237],
  [1260, 560, 380, 250, 79, 70, 229],
  [450, 600, 280, 190, 14, 165, 233],
  [1080, 600, 280, 190, 168, 85, 247],
];

function paint(field: Float32Array, { t, px, lift, swell }: Sky) {
  field.fill(0);
  POOLS.forEach(([cx, cy, rx, ry, ...colour], index) => {
    const left = cx + swell * 90 * Math.sin(t * 0.33 + index * 1.9);
    // Every pool breathes on its own beat, and the ones near the pointer come up to it.
    const near = Math.exp(-(((left / CARD_W - px) / 0.2) ** 2));
    const top = cy - swell * 70 * Math.sin(t * 0.47 + index * 2.3) - lift * 150 * near;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const far = Math.hypot((((x + 0.5) / W) * CARD_W - left) / rx, (((y + 0.5) / H) * CARD_H - top) / ry);
        const wet = 1 / (1 + Math.exp((far - 1) * 6.5));
        const o = (y * W + x) * 3;
        for (let k = 0; k < 3; k++) field[o + k] += (colour[k] - field[o + k]) * wet;
      }
  });
}

/** deplo.build's closing card, alive: pools of colour that drift, breathe and rise to the pointer. */
export function LiquidPaint() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useSky(canvas, paint, true);
  return <canvas ref={canvas} width={W} height={H} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full" />;
}
