"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check } from "lucide-react";
import { useTranslations } from "@fuma-translate/react";
import { useI18n } from "fumadocs-ui/contexts/i18n";
import { Popover, PopoverContent, PopoverTrigger } from "fumadocs-ui/components/ui/popover";
import { rememberLanguage } from "@/lib/browser-language";
import { htmlLang, localize, unlocalize, type Lang } from "@/lib/i18n";

// A language has no flag: the usual country for it, as on deplo.build.
const FLAGS: Record<Lang, string> = { en: "gb", it: "it", es: "es", de: "de", fr: "fr", "pt-br": "br" };

/** The same page in another language; `base` is the basePath, which the browser bundle can't read. */
export function LanguageSwitcher({ base }: { base: string }) {
  const t = useTranslations();
  const { locale, locales = [] } = useI18n();
  const path = unlocalize(usePathname());
  const flag = (lang: string) => (
    // eslint-disable-next-line @next/next/no-img-element -- a 16px static svg, nothing to optimize
    <img
      src={`${base}/flags/${FLAGS[lang as Lang]}.svg`}
      alt=""
      className="size-4 shrink-0 rounded-full object-cover ring-1 ring-[#2b2b2b]"
    />
  );

  return (
    <Popover>
      <PopoverTrigger aria-label={t("Language")} className="interact flex items-center gap-2.5 hover:text-white">
        {flag(locale ?? "en")}
        {locales.find((item) => item.locale === locale)?.name}
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        sideOffset={8}
        className="flex w-56 min-w-0 flex-col gap-1 rounded-xl border-white/10 bg-black p-2 shadow-2xl backdrop-blur-none"
      >
        {locales.map((item) => {
          const active = item.locale === locale;
          return (
            <Link
              key={item.locale}
              href={localize(item.locale as Lang, path)}
              hrefLang={htmlLang(item.locale as Lang)}
              lang={htmlLang(item.locale as Lang)}
              onClick={() => rememberLanguage(item.locale)}
              aria-current={active ? "true" : undefined}
              className={`interact flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm ${
                active ? "bg-white/10 text-white" : "text-fd-muted-foreground hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2.5">
                {flag(item.locale)}
                {item.name}
              </span>
              {active && <Check className="size-4" />}
            </Link>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
