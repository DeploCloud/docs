"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { Globe } from "lucide-react";
import { useTranslations } from "@fuma-translate/react";
import { basePath } from "@/lib/base-path";
import { primaryButton, secondaryButton } from "@/lib/button-styles";
import { MOTION, SplitText, gsap, useGSAP } from "@/lib/gsap";
import { type Lang, localize } from "@/lib/i18n";
import { SITE, siteUrl } from "@/lib/site";

const still = () => () => {};

/** deplo.build's 404 (error-page-content.tsx there): the address asked for, in glass over the code. */
export function NotFoundContent({ lang }: { lang: Lang }) {
  const t = useTranslations();
  const root = useRef<HTMLElement>(null);
  const path = useSyncExternalStore(still, () => window.location.pathname, () => basePath);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.fromTo(
          "[data-drift]",
          { xPercent: -1.5, yPercent: 1.5, rotation: -1 },
          { xPercent: 2, yPercent: -2, rotation: 1.5, duration: 11, ease: "sine.inOut", repeat: -1, yoyo: true },
        );
        gsap.to("[data-caret]", { opacity: 0, duration: 0.01, repeatDelay: 0.55, repeat: -1, yoyo: true });

        const rise = (target: string, delay: number) =>
          gsap.fromTo(
            target,
            { opacity: 0, y: 44, rotationX: 12, scale: 0.97, transformPerspective: 1200, transformOrigin: "50% 100%" },
            { opacity: 1, y: 0, rotationX: 0, scale: 1, duration: 1.1, ease: "expo.out", delay, stagger: 0.1 },
          );
        rise("[data-digit]", 0);
        rise("[data-address]", 0.45);
        rise("[data-text]", 0.2);
        rise("[data-actions]", 0.3);

        gsap.set("h1", { opacity: 1 });
        const title = SplitText.create("h1", { type: "words,chars", mask: "words" });
        gsap.from(title.chars, { yPercent: 125, rotation: 14, transformOrigin: "0% 100%", duration: 1.2, ease: "expo.out", stagger: 0.04, onComplete: () => title.revert() });
      });
    },
    { scope: root },
  );

  return (
    <main
      ref={root}
      data-not-found=""
      className="relative isolate flex min-h-dvh flex-1 flex-col justify-between gap-10 overflow-hidden bg-black px-6 pt-7 pb-8 text-white md:px-10 md:pb-10"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-drift="" className="absolute -inset-[6%] will-change-transform">
          <Image src={`${basePath}/404.svg`} alt="" fill priority unoptimized draggable={false} className="object-cover object-bottom" />
        </div>
      </div>

      <a href={siteUrl(lang, "")} className="interact self-start">
        <Image src={`${basePath}/logo.svg`} alt="Deplo" width={74} height={22} draggable={false} priority />
      </a>

      <div className="relative flex justify-center">
        <div aria-hidden="true" className="flex pr-[0.05em] text-[min(52vw,72dvh)] leading-[0.74] font-semibold tracking-[-0.07em] select-none">
          {[..."404"].map((digit, i) => (
            <span key={i} data-digit="" data-enter="">
              {digit}
            </span>
          ))}
        </div>
        <div className="absolute inset-x-0 top-[82%] flex justify-center sm:top-[58%]">
          <div
            data-address=""
            data-enter=""
            className="flex h-14 max-w-[min(44rem,100%)] items-center gap-3 rounded-full border border-white/14 bg-[#0a0a0a]/80 pr-7 pl-5 text-lg font-medium tracking-[-0.02em] backdrop-blur-[12px] sm:h-20 sm:max-w-[min(44rem,92%)] sm:gap-4 sm:pr-10 sm:pl-7 sm:text-3xl"
          >
            <Globe aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0 sm:size-8" />
            <span className="flex min-w-0 items-center">
              <span className="truncate pr-[0.05em]">
                {new URL(SITE).host}
                {path}
              </span>
              <span data-caret="" aria-hidden="true" className="ml-1.5 inline-block h-[0.95em] w-[3px] shrink-0 translate-y-[0.14em] rounded-full bg-[#8e51ff]" />
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="flex flex-col gap-4">
          <h1 data-enter="" className="text-5xl leading-[1.02] font-semibold tracking-[-0.05em] text-balance sm:text-6xl">
            {t("Page not found")}
          </h1>
          <p data-text="" data-enter="" className="max-w-md text-lg leading-[1.55] text-balance">
            {t("The page you are looking for doesn't exist or has been moved.")}
          </p>
        </div>
        <div data-actions="" data-enter="" className="flex flex-wrap gap-3 md:shrink-0">
          {/* Plain anchors: a client-side push can leave the 404 mounted. */}
          <a href={`${basePath}${localize(lang, "/")}`} className={primaryButton}>
            {t("Back to docs")}
          </a>
          <a href={siteUrl(lang, "")} className={secondaryButton}>
            {t("Back home")}
          </a>
        </div>
      </div>
    </main>
  );
}
