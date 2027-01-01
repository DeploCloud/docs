// Docs check: `bun scripts/docs-check.ts [path-prefix]`. The rules are in AGENTS.md.
import { existsSync } from "node:fs";
import { Glob, YAML } from "bun";
import { i18n, unlocalize } from "../lib/i18n";

const ROOT = "content/docs/(docs)/";

// Word budget per page or folder: the first matching prefix wins.
const BUDGETS: [string, number][] = [
  ["index.mdx", 400],
  ["reference/capabilities", 1400],
  ["reference/", 600],
  ["migrations/index", 480],
  ["migrations/move-from-another-deplo", 480],
  ["guides/networking/domains-and-https", 480],
  ["operations/recovery", 480],
  ["troubleshooting/", 520],
  ["", 350],
];

const BANNED: [RegExp, string][] = [
  [/control plane/i, "internal term, say Deplo or the panel"],
  [/mutual TLS|\bmTLS\b/i, "internal detail"],
  [/`(?:view|manage|configure|deploy|create|delete|move|open|reveal|transfer)_[a-z_]+`/, "permission id, use the panel label"],
  [/deplo-(?:env|team|preview)-/, "internal network name"],
  [/[–—]/, "dash, use a hyphen"],
  [/\p{Extended_Pictographic}/u, "emoji"],
];

// A heading the page shape dropped, and where its content goes.
const HEADINGS: [RegExp, string][] = [
  [/^## Troubleshooting\b/m, "use ## If it does not work"],
  [/^## Good to know\b(?!.*\[#)/m, "a fact people need goes in its step, the rest in content/agents/"],
  [/^Something wrong\?/m, "use ## If it does not work"],
  [/^#{2,4} .*\]\(.*/m, "a heading is a link already: one inside it breaks the page's HTML"],
];

function prose(src: string): string {
  return src
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/^import .*$/gm, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<\/?[A-Za-z][\s\S]*?(?<!-)>/g, " ") // a tag ends at a ">" that is not "->"
    .replace(/\]\([^)]*\)/g, "]");
}

const words = (s: string) => s.match(/[\p{L}\p{N}][\p{L}\p{N}'._/-]*/gu)?.length ?? 0;

const slug = (heading: string) =>
  heading.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*]/g, "").toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s/g, "-");

const filter = process.argv[2] ?? "";
const languages = i18n.languages.filter((l) => l !== i18n.defaultLanguage);
// A translation runs longer than its English page, and the budget is the English one's.
const translation = new RegExp(`\\.(${languages.join("|")})\\.mdx$`);

const sources = new Map<string, string>();
for await (const path of new Glob("**/*.mdx").scan(ROOT)) {
  const rel = path.replaceAll("\\", "/");
  sources.set(rel, await Bun.file(ROOT + rel).text());
}

const fileOf = (url: string) => [`${url.slice(1)}.mdx`, `${url.slice(1)}/index.mdx`.replace(/^\//, "")].find((f) => sources.has(f));
const anchors = new Map<string, Set<string>>();
for (const [rel, src] of sources)
  anchors.set(rel, new Set([...src.replace(/```[\s\S]*?```/g, "").matchAll(/^#{2,4} (.+?)(?: \[#([\w-]+)\])?\r?$/gm)].map((m) => m[2] ?? slug(m[1]))));

function brokenLinks(src: string): string[] {
  const problems: string[] = [];
  for (const [, link, , hash] of src.matchAll(/(?:\]\(|href=")(\/[^)#"\s]*)(#([\w-]+))?/g)) {
    const url = unlocalize(link);
    if (url.startsWith("/api-reference")) continue;
    const target = fileOf(url);
    if (!target) problems.push(`link to a page that does not exist: ${url}`);
    else if (hash && !anchors.get(target)!.has(hash)) problems.push(`no #${hash} on ${url}`);
  }
  return problems;
}

const images = new Set<string>();
let failed = 0;
const report = (name: string, problems: string[]) => {
  if (!problems.length) return;
  failed++;
  console.log(`${name}\n  ${problems.join("\n  ")}`);
};

for (const [rel, src] of sources) {
  if (!rel.startsWith(filter)) continue;
  const english = !translation.test(rel);
  const body = prose(src);
  const problems: string[] = [];

  try {
    const { title, description } = YAML.parse(/^---\r?\n([\s\S]*?)\r?\n---/.exec(src)?.[1] ?? "") ?? {};
    if (!title || !description) problems.push("no title or description");
  } catch (error) {
    problems.push(`frontmatter: ${String(error).split("\n")[0]}`);
  }

  if (english) {
    const budget = BUDGETS.find(([p]) => rel.startsWith(p))![1];
    const n = words(body);
    if (n > budget) problems.push(`${n} words, budget ${budget}`);

    for (const lang of languages) if (!sources.has(rel.replace(/\.mdx$/, `.${lang}.mdx`))) problems.push(`no ${lang} translation`);
    const notes = `content/agents/${rel.replace(/\/index\.mdx$|\.mdx$/, "")}.md`;
    if (!existsSync(notes)) problems.push(`no notes for agents: ${notes}`);
  } else {
    const page = rel.replace(translation, ".mdx");
    const missing = [...(anchors.get(page) ?? [])].filter((a) => !anchors.get(rel)!.has(a));
    if (!anchors.has(page)) problems.push("its English page is gone");
    else if (missing.length) problems.push(`headings without their English anchor: ${missing.join(", ")}`);
  }

  problems.push(...brokenLinks(src));
  for (const [, image] of src.replace(/<Screenshot src="([^"]+)"/g, "/screenshots/$1.png").matchAll(/\/(screenshots\/[\w./-]+)/g)) {
    images.add(image);
    if (!existsSync(`public/${image}`)) problems.push(`no such picture: ${image}`);
  }

  for (const [re, why] of HEADINGS) if (re.test(src)) problems.push(`"${src.match(re)![0]}": ${why}`);
  if (!rel.startsWith("getting-started/") && /^## (Next steps|See also)\b/m.test(src))
    problems.push("## Next steps only in getting-started/");

  if (!rel.startsWith("reference/"))
    for (const [re, why] of BANNED) {
      const m = body.match(re);
      if (m) problems.push(`"${m[0]}": ${why}`);
    }

  report(rel, problems);
}

for await (const path of new Glob("**/*.md").scan("content/agents")) {
  const rel = path.replaceAll("\\", "/");
  if (!rel.startsWith(filter.replace(/\/$/, ""))) continue;
  const src = await Bun.file(`content/agents/${rel}`).text();
  report(`content/agents/${rel}`, [...(fileOf(rel === "index.md" ? "/" : `/${rel.slice(0, -3)}`) ? [] : ["its page is gone"]), ...brokenLinks(src)]);
}

if (!filter)
  for await (const path of new Glob("**/*.png").scan("public/screenshots"))
    if (!images.has(`screenshots/${path.replaceAll("\\", "/")}`)) report(`public/screenshots/${path}`, ["no page shows it"]);

console.log(failed ? `\n${failed} page(s) to fix` : "All pages pass");
process.exit(failed ? 1 : 0);
