import { source } from "@/lib/source";
import { markdownUrl } from "@/lib/get-llm-text";

export const revalidate = false;

/** The index an agent starts from: every English page, by section, at its Markdown address. */
export function GET() {
  const sections = new Map<string, string[]>();
  for (const page of source.getPages()) {
    if (page.locale !== "en") continue;
    const section = page.slugs[0] ?? "start";
    const line = `- [${page.data.title}](${markdownUrl(page.url)}): ${page.data.description}`;
    sections.set(section, [...(sections.get(section) ?? []), line]);
  }
  const body = [...sections].map(([name, lines]) => `## ${name}\n\n${lines.join("\n")}`);
  return new Response(`# Deplo documentation\n\n> How to use Deplo. Every page is Markdown at its address plus .mdx.\n\n${body.join("\n\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
