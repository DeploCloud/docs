"use client";

import type { RefObject } from "react";

import { MOTION, REDUCED, ScrollTrigger, gsap, useGSAP } from "./gsap";

/** Drawn this small and stretched by the browser, colour turns soft on its own and a frame costs nothing. */
export const W = 96;
export const H = 32;

/** What moves a sky: its clock, where the pointer is and how much it counts, how far the waves have grown, how far the page has scrolled. */
export type Sky = { t: number; px: number; lift: number; swell: number; rise: number };
/** Writes the colours of one frame, three numbers a pixel. */
type Paint = (field: Float32Array, sky: Sky, canvas: HTMLCanvasElement) => void;

/**
 * Runs a canvas sky while it is on screen. The pointer over its section leans it, scrolling past raises it.
 * With less motion it draws once if `still`, otherwise it stays clear and the CSS gradient under it shows.
 */
export function useSky(ref: RefObject<HTMLCanvasElement | null>, paint: Paint, still = false) {
  useGSAP(() => {
    const canvas = ref.current;
    const host = canvas?.closest<HTMLElement>("footer, section, [data-sky]");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    const image = ctx.createImageData(W, H);
    const field = new Float32Array(W * H * 3);
    const sky: Sky = { t: 0, px: 0.5, lift: 0, swell: 0, rise: 0 };
    const draw = () => {
      paint(field, sky, canvas);
      for (let p = 0; p < W * H; p++) {
        image.data[p * 4] = field[p * 3];
        image.data[p * 4 + 1] = field[p * 3 + 1];
        image.data[p * 4 + 2] = field[p * 3 + 2];
        image.data[p * 4 + 3] = 255;
      }
      ctx.putImageData(image, 0, 0);
    };
    const mm = gsap.matchMedia();

    mm.add(REDUCED, () => {
      if (still) draw();
      else ctx.clearRect(0, 0, W, H);
    });

    mm.add(MOTION, () => {
      let wait = 0;
      const tick = (_time: number, delta: number) => {
        wait += delta;
        // 30 a second is plenty for something this slow, and every one redraws the whole screen.
        if (wait < 30) return;
        sky.t += Math.min(wait, 50) / 1000;
        wait = 0;
        draw();
      };
      draw();
      const live = ScrollTrigger.create({
        trigger: canvas,
        start: "top bottom",
        end: "bottom top",
        onToggle: ({ isActive }) => (isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
      });
      gsap.to(sky, { swell: 1, duration: 3, ease: "power2.inOut" });
      gsap.to(sky, { rise: 1, ease: "none", scrollTrigger: { trigger: canvas, start: "top top", end: "bottom top", scrub: 0.6 } });

      const toX = gsap.quickTo(sky, "px", { duration: 1.6, ease: "power3.out" });
      const toLift = gsap.quickTo(sky, "lift", { duration: 1.6, ease: "power2.out" });
      const onMove = (event: PointerEvent) => {
        const box = host.getBoundingClientRect();
        toX((event.clientX - box.left) / box.width);
        toLift(1);
      };
      const onLeave = () => void toLift(0);
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);

      return () => {
        live.kill();
        gsap.ticker.remove(tick);
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerleave", onLeave);
      };
    });
    return () => mm.revert();
  });
}
