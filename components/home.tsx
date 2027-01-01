import type { ReactNode } from "react";
import Image from "next/image";
import { basePath } from "@/lib/base-path";

/** A home section's title, with its line on the right. */
export function HomeHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="not-prose mt-20 mb-10 flex self-start flex-col justify-between gap-4 md:mt-28 md:flex-row md:items-end">
      <h2 className="max-w-xl text-4xl leading-[1.05] font-semibold tracking-[-0.05em] text-balance text-fd-foreground md:text-5xl">{title}</h2>
      {children && <div className="max-w-xs text-balance text-fd-muted-foreground md:text-right">{children}</div>}
    </div>
  );
}

/** A reason to use Deplo: an icon, a title and a line. */
export function HomePoint({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="mb-3 text-fd-muted-foreground [&_svg]:size-5">{icon}</span>
      <p className="text-lg font-medium tracking-tight text-fd-foreground">{title}</p>
      <p className="text-sm leading-relaxed text-fd-muted-foreground">{description}</p>
    </div>
  );
}

/** A feature with its drawing from deplo.build (`assets/media/feature-art` there). */
export function FeatureCard({ href, art, title, description }: { href: string; art: string; title: string; description: string }) {
  return (
    <a href={`${basePath}${href}`} className="interact flex flex-col gap-4 rounded-2xl">
      <span className="painted aspect-video">
        <Image
          src={`${basePath}/features/${art}.webp`}
          alt=""
          width={1920}
          height={1080}
          sizes="(min-width: 1024px) 380px, 100vw"
          draggable={false}
          className="size-full object-cover"
        />
      </span>
      <span className="px-1">
        <span className="block text-lg font-medium tracking-tight text-fd-foreground">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-fd-muted-foreground">{description}</span>
      </span>
    </a>
  );
}
