"use client";

import { useRef } from "react";

import { H, W, useSky, type Sky } from "@/lib/sky";

/** The gradient of .page-band-sky in global.css, then a warmer tone that only the crests of the waves reach. */
const RAMP = [
  [0, 0, 0, 0],
  [0.3, 6, 6, 31],
  [0.55, 29, 12, 69],
  [0.8, 74, 19, 80],
  [1, 138, 42, 58],
  [1.4, 226, 98, 66],
];
/** How much higher or lower than the still gradient the colour sits, across the width. */
const crest = (u: number, { t, px, lift, swell, rise }: Sky) =>
  swell *
    (0.17 * Math.sin(u * 3.1 + t * 0.32) + 0.1 * Math.sin(u * 7.3 - t * 0.45 + 1.7) + 0.05 * Math.sin(u * 13 + t * 0.7)) +
  0.24 * lift * Math.exp(-(((u - px) / 0.17) ** 2)) +
  0.3 * rise;

function paint(field: Float32Array, sky: Sky) {
  for (let x = 0; x < W; x++) {
    const lean = 1 + crest((x + 0.5) / W, sky);
    for (let y = 0; y < H; y++) {
      const p = Math.min(((y + 0.5) / H) * lean, RAMP[RAMP.length - 1][0]);
      let i = 1;
      while (i < RAMP.length - 1 && RAMP[i][0] < p) i++;
      const from = RAMP[i - 1];
      const to = RAMP[i];
      const mix = (p - from[0]) / (to[0] - from[0]);
      for (let k = 0; k < 3; k++) field[(y * W + x) * 3 + k] = from[k + 1] + (to[k + 1] - from[k + 1]) * mix;
    }
  }
}

/** deplo.build's night at the top of a page, alive: it rolls, swells under the pointer and climbs with the scroll. */
export function NightSky() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useSky(canvas, paint);
  return <canvas ref={canvas} width={W} height={H} aria-hidden="true" className="absolute inset-0 size-full" />;
}
