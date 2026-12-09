import type { MetadataRoute } from "next";

import { isFallback, languageAlternates, source } from "@/lib/source";
import { pageUrl } from "@/lib/base-path";
import { unlocalize } from "@/lib/i18n";

// deplo.build's sitemap walks its CMS and cannot see the manual: its robots.txt points here.
// Absolute URLs with the basePath, which Next does not add; untranslated fallbacks stay out.
export default function sitemap(): MetadataRoute.Sitemap {
  return source
    .getPages()
    .filter((page) => !isFallback(page))
    .map((page) => ({
      url: pageUrl(page.url),
      changeFrequency: "weekly",
      priority: unlocalize(page.url) === "/" ? 0.9 : 0.7,
      alternates: { languages: languageAlternates(page.slugs) },
    }));
}
