import { notFound } from "next/navigation";
import {
  DocsPage,
  DocsBody,
  DocsDescription,
  DocsTitle,
  MarkdownCopyButton,
  PageBreadcrumb,
} from "fumadocs-ui/layouts/docs/page";
import { getMDXComponents } from "@/mdx-components";
import { isFallback, languageAlternates, source } from "@/lib/source";
import { type Lang, localize, unlocalize } from "@/lib/i18n";
import { translator } from "@/lib/messages";
import { pageUrl } from "@/lib/base-path";
import { markdownUrl } from "@/lib/get-llm-text";
import { PageFeedback } from "@/components/page-feedback";
import { ViewOptions } from "@/components/view-options";
import { BetaChip } from "@/components/beta-chip";
import { BETA_PAGES } from "@/lib/beta-pages";
import { smallButton } from "@/lib/button-styles";
import { Callout } from "fumadocs-ui/components/callout";

export default async function Page(props: PageProps<"/[lang]/[[...slug]]">) {
  const params = await props.params;
  const lang = params.lang as Lang;
  const page = source.getPage(params.slug, lang);
  if (!page) notFound();

  const MDXContent = page.data.body;
  const path = unlocalize(page.url);
  const markdownPath = path === "/" ? localize(lang, "/index.mdx") : `${page.url}.mdx`;
  const isHome = path === "/";
  const isBeta = BETA_PAGES.has(path);
  const t = translator(lang);
  const notice = isFallback(page)
    ? t(path.startsWith("/api-reference") ? "The API reference is written in English only." : "This page is not translated yet, so it is shown in English.")
    : undefined;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full} breadcrumb={{ enabled: false }} tableOfContent={{ single: true }}>
      {!isHome && (
        <header className="flex flex-col mb-4 gap-8 border-b pb-8 md:flex-row md:items-end md:justify-between">
          <div className="flex min-w-0 flex-col gap-4">
            <PageBreadcrumb className="min-w-0" />
            <div className="flex flex-wrap items-center gap-3">
              <DocsTitle className="text-4xl leading-[1.05] font-semibold tracking-[-0.05em] text-balance md:text-5xl">
                {page.data.title}
              </DocsTitle>
              {isBeta && <BetaChip />}
            </div>
            <DocsDescription className="mb-0 max-w-xl text-lg leading-[1.6] text-balance">
              {page.data.description}
            </DocsDescription>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <MarkdownCopyButton markdownUrl={markdownPath} className={smallButton} />
            <ViewOptions
              markdownUrl={markdownPath}
              githubUrl={`https://github.com/DeploCloud/docs/blob/main/content/docs/${page.path}`}
            />
          </div>
        </header>
      )}
      {notice && <Callout className="mt-0">{notice}</Callout>}
      <DocsBody className={isHome ? "max-w-none" : undefined}>
        <MDXContent components={getMDXComponents(undefined, lang)} />
      </DocsBody>
      <PageFeedback />
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams("slug", "lang");
}

export async function generateMetadata(props: PageProps<"/[lang]/[[...slug]]">) {
  const params = await props.params;
  const page = source.getPage(params.slug, params.lang);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    // Without one Google picks a canonical itself and files the page as a
    // duplicate. Absolute because Next does not add basePath to metadata.
    // An untranslated page is the English one, so that is its canonical.
    alternates: {
      canonical: pageUrl(isFallback(page) ? unlocalize(page.url) : page.url),
      languages: languageAlternates(page.slugs),
      types: { "text/markdown": markdownUrl(page.url) },
    },
  };
}
