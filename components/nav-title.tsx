"use client";

import type { ComponentProps } from "react";
import Image from "next/image";
import { useI18n } from "fumadocs-ui/contexts/i18n";
import { basePath } from "@/lib/base-path";
import { siteUrl } from "@/lib/site";
import { type Lang, i18n } from "@/lib/i18n";

export function NavTitle({ className }: ComponentProps<"a">) {
  const lang = (useI18n().locale ?? i18n.defaultLanguage) as Lang;
  return (
    <a href={siteUrl(lang, "")} className={`${className ?? ""} nav-logo`}>
      <Image src={`${basePath}/logo.svg`} alt="Deplo" width={74} height={22} draggable={false} priority />
    </a>
  );
}
