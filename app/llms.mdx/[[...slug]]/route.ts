import { notFound } from "next/navigation";
import { getLLMText } from "@/lib/get-llm-text";
import { source } from "@/lib/source";
import { i18n, isLang } from "@/lib/i18n";

export const revalidate = false;

// "/it/guides/x.mdx" arrives as ["it", "guides", "x"], "/it/index.mdx" as ["it", "index"].
export async function GET(_req: Request, { params }: RouteContext<"/llms.mdx/[[...slug]]">) {
  const { slug = [] } = await params;
  const [first, ...rest] = slug;
  const lang = isLang(first) && first !== i18n.defaultLanguage ? first : i18n.defaultLanguage;
  const slugs = lang === i18n.defaultLanguage ? slug : rest;
  const page = source.getPage(slugs.join("/") === "index" ? [] : slugs, lang);
  if (!page) notFound();

  return new Response(await getLLMText(page), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}

export function generateStaticParams() {
  return source
    .generateParams("slug", "lang")
    .map(({ lang, slug }) => ({ slug: lang === i18n.defaultLanguage ? slug : [lang, ...slug] }));
}
