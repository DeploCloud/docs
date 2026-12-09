import { defineI18n } from "fumadocs-core/i18n";

// English at the root, the rest under their code: /guides/x, /it/guides/x. A page is `x.mdx`, its translation `x.it.mdx`.
export const i18n = defineI18n({
  languages: ["en", "it", "es", "de", "fr", "pt-br"],
  defaultLanguage: "en",
  hideLocale: "default-locale",
  parser: "dot",
});

export type Lang = (typeof i18n.languages)[number];

export const isLang = (value: unknown): value is Lang => i18n.languages.includes(value as Lang);

/** A `[lang]` param that is no language ("/foo.php") renders in English and 404s. */
export const asLang = (value: unknown): Lang => (isLang(value) ? value : i18n.defaultLanguage);

/** The BCP 47 tag for `<html lang>`, hreflang and og:locale. */
export const htmlLang = (lang: Lang) => (lang === "pt-br" ? "pt-BR" : lang);

/** A docs path in a language: "/guides/x" -> "/it/guides/x". */
export const localize = (lang: Lang, path: string) =>
  lang === i18n.defaultLanguage ? path : `/${lang}${path === "/" ? "" : path}`;

/** The English path behind a localized one: "/it/guides/x" -> "/guides/x". */
export function unlocalize(path: string) {
  const first = path.split("/")[1];
  return isLang(first) && first !== i18n.defaultLanguage ? path.slice(first.length + 1) || "/" : path;
}
