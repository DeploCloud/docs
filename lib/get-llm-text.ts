import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { pageUrl } from "@/lib/base-path";
import { type Lang, localize, unlocalize } from "@/lib/i18n";
import type { Page } from "@/lib/source";

/** Where a page's Markdown is, from its docs path: "/" -> ".../docs/index.mdx", "/it/guides/x" -> ".../docs/it/guides/x.mdx". */
export const markdownUrl = (path: string) => `${pageUrl(unlocalize(path) === "/" ? `${path.replace(/\/$/, "")}/index` : path)}.mdx`;

/** The page as plain Markdown, then what only an agent needs: content/agents/<path>.md, in English for every language. */
export async function getLLMText(page: Page) {
  const file = join(process.cwd(), "content/agents", `${unlocalize(page.url).slice(1) || "index"}.md`);
  const notes = await readFile(file, "utf8").catch(() => "");
  // A link leads to the Markdown of the next page, in the language of this one.
  const links = (text: string) =>
    text.replace(/\]\((\/[^)#\s]*)(#[^)]*)?\)/g, (_, path, hash = "") => `](${markdownUrl(localize(page.locale as Lang, path))}${hash})`);
  const body = String(page.data._exports.plainMarkdown).replaceAll("\r\n", "\n").replace(/ \[#[\w-]+\]$/gm, "").replace(/\n{3,}/g, "\n\n");
  return [
    `# ${page.data.title}`,
    page.data.description,
    `Page: ${pageUrl(page.url)}`,
    links(body).trim(),
    notes && `## Details for agents\n\n${links(notes).trim()}`,
  ]
    .filter(Boolean)
    .join("\n\n")
    .concat("\n");
}
