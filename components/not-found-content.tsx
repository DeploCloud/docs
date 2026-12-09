import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { localize } from "@/lib/i18n";
import { translator } from "@/lib/messages";

export function NotFoundContent({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-black px-6 py-24 text-center">
      <div className="deplo-aurora pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-[55vh] overflow-hidden">
        <span className="deplo-blob" />
        <span className="deplo-blob" />
        <span className="deplo-blob" />
      </div>

      <span className="font-display text-9xl leading-none font-bold tracking-tighter sm:text-[10rem] md:text-[12rem]">
        404
      </span>

      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          {t("Page not found")}
        </h1>
        <p className="max-w-md text-balance text-fd-muted-foreground">
          {t("The page you are looking for doesn't exist or has been moved.")}
        </p>
      </div>

      <Link
        href={localize(lang, "/")}
        className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-black transition duration-300 focus:outline-hidden lg:hover:opacity-80"
      >
        {t("Back to docs")}
      </Link>
    </div>
  );
}
