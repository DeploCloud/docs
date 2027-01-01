import type { ReactNode } from "react";
import { primaryButton } from "@/lib/button-styles";
import { CtaChevron } from "@/components/cta-chevron";
import { LiquidPaint } from "@/components/liquid-paint";

export function CtaCard({
  badge,
  title,
  href,
  cta,
  children,
}: {
  badge?: string;
  title: string;
  href: string;
  cta: string;
  children: ReactNode;
}) {
  return (
    <section className="painted not-prose my-6 bg-black px-6 pt-8 pb-16 text-white md:px-10 md:pt-10 md:pb-20">
      <LiquidPaint />
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-3xl leading-[1.05] font-semibold tracking-[-0.05em] text-balance md:text-4xl">{title}</p>
        {badge && (
          <span className="glass px-3 py-1 text-xs">
            {badge}
          </span>
        )}
      </div>
      <div className="mt-4 max-w-xl leading-[1.6] text-balance">{children}</div>
      <a href={href} className={`${primaryButton} mt-6`}>
        <CtaChevron>{cta}</CtaChevron>
      </a>
    </section>
  );
}
