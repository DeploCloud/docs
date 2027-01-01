import { createElement, Fragment } from "react";
import { FlaskConical } from "lucide-react";
import { loader, type InferPageType } from "fumadocs-core/source";
import { visit } from "fumadocs-core/page-tree";
import { defineDocs } from "fumadocs-mdx/macro";
import { BETA_PAGES } from "@/lib/beta-pages";
import { pageUrl } from "@/lib/base-path";
import { htmlLang, i18n, unlocalize } from "@/lib/i18n";

const docs = defineDocs({
  dir: "content/docs",
  docs: { async: false, postprocess: { includeProcessedMarkdown: false, valueToExport: ["plainMarkdown"] } },
});

export const source = loader({
  i18n,
  baseUrl: "/",
  source: docs.toFumadocsSource(),
});

for (const tree of Object.values(source.pageTree)) visit(tree, (node) => {
  const url =
    node.type === "page" ? node.url : node.type === "folder" ? node.index?.url : undefined;
  if (url && BETA_PAGES.has(unlocalize(url))) {
    node.name = createElement(
      Fragment,
      null,
      node.name,
      createElement(FlaskConical, {
        className:
          "ms-1.5 inline size-3.5 shrink-0 align-text-bottom text-fd-muted-foreground",
        "aria-hidden": true,
      }),
    );
  }
});

export type Page = InferPageType<typeof source>;

/** A page served in another language with its English text, because nobody translated it yet. */
export const isFallback = (page: Page) =>
  page.locale !== i18n.defaultLanguage && page.data === source.getPage(page.slugs)?.data;

/** hreflang: every language the page is written in, English as x-default. */
export function languageAlternates(slugs: string[]) {
  const out: Record<string, string> = {};
  for (const lang of i18n.languages) {
    const page = source.getPage(slugs, lang);
    if (page && !isFallback(page)) out[htmlLang(lang)] = pageUrl(page.url);
  }
  return { ...out, "x-default": out.en };
}

