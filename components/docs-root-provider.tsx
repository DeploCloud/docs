"use client";

import { usePathname } from "next/navigation";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { I18nProviderProps } from "fumadocs-ui/contexts/i18n";
import type { ReactNode } from "react";
import { unlocalize } from "@/lib/i18n";

export function DocsRootProvider({ children, i18n }: { children: ReactNode; i18n: I18nProviderProps }) {
  const pathname = usePathname();
  const defaultTag = unlocalize(pathname).startsWith("/api-reference") ? "api-reference" : "docs";

  return (
    <RootProvider
      theme={{ defaultTheme: "dark", forcedTheme: "dark" }}
      search={{ options: { defaultTag } }}
      i18n={i18n}
    >
      {children}
    </RootProvider>
  );
}
