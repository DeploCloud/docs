"use client";

import { usePathname, useRouter } from "next/navigation";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { I18nProviderProps } from "fumadocs-ui/contexts/i18n";
import type { ReactNode } from "react";
import { LANGUAGE_KEY } from "@/lib/browser-language";
import { localize, unlocalize, type Lang } from "@/lib/i18n";

export function DocsRootProvider({ children, i18n }: { children: ReactNode; i18n: I18nProviderProps }) {
  const pathname = usePathname();
  const router = useRouter();
  // Fumadocs' own switch, plus the pick remembered so an English URL stops following the browser.
  const onLocaleChange = (lang: string) => {
    try {
      localStorage.setItem(LANGUAGE_KEY, lang);
    } catch {}
    router.push(localize(lang as Lang, unlocalize(pathname)));
  };
  const defaultTag = unlocalize(pathname).startsWith("/api-reference") ? "api-reference" : "docs";

  return (
    <RootProvider
      theme={{ defaultTheme: "dark", forcedTheme: "dark" }}
      search={{ options: { defaultTag } }}
      i18n={{ ...i18n, onLocaleChange }}
    >
      {children}
    </RootProvider>
  );
}
