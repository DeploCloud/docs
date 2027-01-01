// Docs style check: `bun scripts/docs-check.ts [path-prefix]`. The rules are in AGENTS.md.
import { Glob } from "bun";
import { i18n } from "../lib/i18n";

const ROOT = "content/docs/(docs)/";

// Word budget per folder: the first matching prefix wins.
const BUDGETS: [string, number][] = [
  ["index.mdx", 1200],
  ["troubleshooting/", 1300],
  ["reference/", 1500],
  ["migrations/", 900],
  ["operations/", 700],
  ["hosting-providers/", 700],
  ["getting-started/", 650],
  ["", 500],
];

const BANNED: [RegExp, string][] = [
  [/control plane/i, "internal term, say Deplo or the panel"],
  [/mutual TLS|\bmTLS\b/i, "internal detail"],
  [/`(?:view|manage|configure|deploy|create|delete|move|open|reveal|transfer)_[a-z_]+`/, "permission id, use the panel label"],
  [/deplo-(?:env|team|preview)-/, "internal network name"],
];

function prose(src: string): string {
  return src
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/^import .*$/gm, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<\/?[A-Za-z][\s\S]*?(?<!-)>/g, " ") // a tag ends at a ">" that is not "->"
    .replace(/\]\([^)]*\)/g, "]");
}

const words = (s: string) => s.match(/[\p{L}\p{N}][\p{L}\p{N}'._/-]*/gu)?.length ?? 0;

const filter = process.argv[2] ?? "";
// A translation runs longer than its English page, and the budget is the English one's.
const translation = new RegExp(`\\.(${i18n.languages.join("|")})\\.mdx$`);
let failed = 0;

for await (const path of new Glob("**/*.mdx").scan(ROOT)) {
  const rel = path.replaceAll("\\", "/");
  if (!rel.startsWith(filter)) continue;
  const src = await Bun.file(ROOT + rel).text();
  const body = prose(src);
  const problems: string[] = [];

  const budget = BUDGETS.find(([p]) => rel.startsWith(p))![1];
  const n = words(body);
  if (n > budget && !translation.test(rel)) problems.push(`${n} words, budget ${budget}`);

  if (!rel.startsWith("troubleshooting/") && /^## Troubleshooting\b/m.test(src))
    problems.push("## Troubleshooting belongs in troubleshooting/");
  if (!rel.startsWith("getting-started/") && /^## (Next steps|See also)\b/m.test(src))
    problems.push("## Next steps only in getting-started/");

  if (!rel.startsWith("reference/"))
    for (const [re, why] of BANNED) {
      const m = body.match(re);
      if (m) problems.push(`"${m[0]}": ${why}`);
    }

  if (problems.length) {
    failed++;
    console.log(`${rel}\n  ${problems.join("\n  ")}`);
  }
}

console.log(failed ? `\n${failed} page(s) to fix` : "All pages pass");
process.exit(failed ? 1 : 0);
