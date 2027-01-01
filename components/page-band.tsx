import type { ReactNode } from "react";
import { NightSky } from "@/components/night-sky";

/** deplo.build's page top, the night falling into dawn. Only the home opens with it: every other page stays black. */
export function PageBand({ children, foot, className = "" }: { children: ReactNode; foot?: ReactNode; className?: string }) {
  return (
    <section className="page-band not-prose">
      <div aria-hidden className={`page-band-sky ${foot ? "bottom-32 md:bottom-56" : "bottom-0"}`}>
        <NightSky />
      </div>
      <div className={className}>{children}</div>
      {foot && <div className="mt-12 md:mt-16">{foot}</div>}
    </section>
  );
}
