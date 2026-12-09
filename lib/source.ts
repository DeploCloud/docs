import { createElement, Fragment } from "react";
import { icons, FlaskConical } from "lucide-react";
import { loader, type InferPageType } from "fumadocs-core/source";
import { visit } from "fumadocs-core/page-tree";
import { defineDocs } from "fumadocs-mdx/macro";
import { BETA_PAGES } from "@/lib/beta-pages";
import { pageUrl } from "@/lib/base-path";
import { htmlLang, i18n, unlocalize } from "@/lib/i18n";

const DEPLO_MARK_PATH =
  "M90.0498 45.2217H191.11C271.682 45.2219 336.999 110.538 336.999 191.11C336.999 271.682 271.682 336.999 191.11 336.999H45.2217V257.566H179.707C216.409 257.566 246.163 227.813 246.163 191.11C246.163 154.408 216.409 124.655 179.707 124.654H45.2217V90.0498H0V0H90.0498V45.2217Z";

const docs = defineDocs({
  dir: "content/docs",
  docs: { async: false, postprocess: { includeProcessedMarkdown: false } },
});

export const source = loader({
  i18n,
  baseUrl: "/",
  source: docs.toFumadocsSource(),
  icon(icon) {
    if (!icon) return;
    if (icon === "DeploMark") {
      return createElement(
        "svg",
        { viewBox: "0 0 337 337", fill: "currentColor", "aria-hidden": true },
        createElement("path", { d: DEPLO_MARK_PATH }),
      );
    }
    if (icon in icons) return createElement(icons[icon as keyof typeof icons]);
  },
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

