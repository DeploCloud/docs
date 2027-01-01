import { defineConfig } from "fumadocs-mdx/config";
import type { StructuredDataContent as Content } from "fumadocs-core/mdx-plugins";
import { createStringifier, markdownTable, replaceSource, type Stringifier } from "fumadocs-core/mdx-plugins/stringifier";
import type { Expression, ObjectExpression } from "estree";
import type { Nodes, Root } from "mdast";
import type { VFile } from "vfile";

const BLOCK_TYPES = ["heading", "paragraph", "blockquote", "tableRow"];
// Navigation and lookup lists stay out of search: the page they point at is the hit (AGENTS.md).
const SKIPPED = ["Accordions", "Cards", "Card", "a"];
// By id, which a translation keeps: "## Prossimi passi [#next-steps]".
const NAV_HEADINGS = ["next-steps", "see-also"];

// Words outside code and links: "See [Deploys and builds] for more." has three.
function proseWords(node: Nodes, code = false): number {
  if (node.type === "text" || (code && node.type === "inlineCode")) return node.value.split(/\s+/).filter((word) => /[a-z]{2}/i.test(word)).length;
  if (node.type === "link" || !("children" in node)) return 0;
  return node.children.reduce((sum, child) => sum + proseWords(child, code), 0);
}

const hasLink = (node: Nodes): boolean =>
  node.type === "link" || ("children" in node && node.children.some(hasLink));

const literal = (value: Expression) =>
  value.type === "Literal" && typeof value.value === "string" ? value.value : undefined;

// The rows of a <TypeTable>: [key, type, description].
function typeTableCells(node: Nodes): string[][] {
  if (node.type !== "mdxJsxFlowElement") return [];
  const value = node.attributes.find((a) => a.type === "mdxJsxAttribute" && a.name === "type")?.value;
  const statement = typeof value === "object" ? value?.data?.estree?.body[0] : undefined;
  if (statement?.type !== "ExpressionStatement" || statement.expression.type !== "ObjectExpression") return [];
  return statement.expression.properties.flatMap((property) => {
    if (property.type !== "Property" || property.value.type !== "ObjectExpression") return [];
    const key = property.key.type === "Identifier" ? property.key.name : literal(property.key as Expression);
    const fields = new Map(
      (property.value as ObjectExpression).properties.flatMap((field) =>
        field.type === "Property" && field.key.type === "Identifier"
          ? [[field.key.name, literal(field.value as Expression)] as const]
          : [],
      ),
    );
    return key ? [[key, fields.get("type") ?? "", fields.get("description") ?? ""]] : [];
  });
}

// One search entry per row: "**key** - type - description".
const typeTableRows = (node: Nodes): Content[] =>
  typeTableCells(node).map(([key, ...rest]) => ({
    heading: undefined,
    content: [`**${key}**`, ...rest].filter(Boolean).join(" - "),
  }));

// Picks what each search block contributes; remark-structure then slices the rest from the source.
function remarkSearch() {
  return (tree: Root, file: VFile) => {
    const drop = (node: Nodes) => replaceSource(file, node, "", "search");
    const visit = (node: Nodes) => {
      if (node.type === "mdxJsxFlowElement" && (SKIPPED.includes(node.name ?? "") || !node.children.length)) {
        node.data = { ...node.data, structuredData: { contents: node.name === "TypeTable" ? typeTableRows(node) : [] } };
      } else if (node.type === "heading") {
        if (NAV_HEADINGS.includes(String(node.data?.hProperties?.id))) node.children.forEach(drop);
      } else if (BLOCK_TYPES.includes(node.type)) {
        // Fragments ("Save.", a lone `reset_role`) and "See [that page]." lines.
        // A row stays: it holds the error people paste.
        const row = node.type === "tableRow";
        const words = proseWords(node, row);
        if (words < 2 || (!row && words <= 3 && hasLink(node))) drop(node);
        else if (node.type === "tableRow") {
          // `\|` is table syntax: the cell's text is a plain pipe.
          const cells = node.children;
          const text = (s: Stringifier) => cells.map((c) => s.inner(c).replaceAll("\\|", "|").trim());
          replaceSource(file, node, (s) => text(s).filter(Boolean).join(" - "), "search");
        }
      } else if (node.type === "table") {
        // Only body rows become search entries.
        const [header, ...rows] = node.children;
        drop(header);
        rows.forEach(visit);
      } else if ("children" in node) node.children.forEach(visit);
    };
    visit(tree);
  };
}

// The steps of a task stay out of "On this page": it lists the tasks.
function remarkStepHeadings() {
  return (tree: Root) => {
    const visit = (node: Nodes, inStep: boolean) => {
      if (node.type === "heading" && inStep) node.data = { ...node.data, hProperties: { ...node.data?.hProperties, "data-fd-toc": "hidden" } };
      else if ("children" in node) for (const child of node.children) visit(child, inStep || (node.type === "mdxJsxFlowElement" && node.name === "Step"));
    };
    visit(tree, false);
  };
}

const PICTURES = ["Image", "Screenshot"];

const dedent = (text: string) => {
  const lines = text.replace(/^\n+|\s+$/g, "").split("\n");
  const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => line.search(/\S/)));
  return lines.map((line) => line.slice(indent)).join("\n");
};

// What an agent reads at a page's .mdx address (lib/get-llm-text.ts): the same page with no JSX.
function remarkPlainMarkdown() {
  return (tree: Root, file: VFile) => {
    const visit = (node: Nodes) => {
      if ("children" in node) node.children.forEach(visit);
      if (node.type === "mdxjsEsm" || node.type === "mdxFlowExpression") return replaceSource(file, node, "", "markdown");
      if (node.type !== "mdxJsxFlowElement" && node.type !== "mdxJsxTextElement") return;
      const attr = (name: string) => {
        const value = node.attributes.find((a) => a.type === "mdxJsxAttribute" && a.name === name)?.value;
        return typeof value === "string" ? value : (value?.value.match(/`\$\{basePath\}(.*)`/)?.[1] ?? "");
      };
      const set = (text: string | ((inner: string) => string)) =>
        replaceSource(file, node, (s) => {
          const out = typeof text === "string" ? text : text(dedent(s.inner(node)));
          return node.type === "mdxJsxFlowElement" ? `\n${out}\n` : out;
        }, "markdown");
      const link = `[${attr("title")}](${attr("href")})`;
      if (PICTURES.includes(node.name ?? "")) set("");
      else if (node.name === "TypeTable")
        set(markdownTable([["Name", "Type", "Description"], ...typeTableCells(node).map((row) => row.map((c) => c.replaceAll("|", "\\|")))]));
      else if (node.name === "Callout")
        set((inner) => [attr("title") && `**${attr("title")}**`, inner].filter(Boolean).join("\n\n").replace(/^|\n/g, "$&> "));
      else if (node.name === "Tab") set((inner) => `**${attr("value")}**\n\n${inner}`);
      else if (node.name === "Accordion") set((inner) => `**${attr("title")}**\n\n${inner}`);
      else if (node.name === "Card" || node.name === "FeatureCard") set(`- ${link}: ${attr("description")}`);
      else if (node.name === "HomeHeading") set((inner) => [`## ${attr("title")}`, inner].filter(Boolean).join("\n\n"));
      else if (node.name === "CtaCard") set((inner) => `**${attr("title")}**\n\n${inner}\n\n[${attr("cta")}](${attr("href")})`);
      else if (node.name === "a") set((inner) => `[${inner}](${attr("href")})`);
      else {
        if (node.name === "Steps")
          node.children.forEach((step, i) =>
            replaceSource(file, step, (s) => `\n${dedent(s.inner(step)).replace(/^(#+ )?/, `$1${i + 1}. `)}\n`, "markdown"),
          );
        set((inner) => inner);
      }
    };
    visit(tree);
    file.data.plainMarkdown = createStringifier(file, "markdown").stringify(tree);
  };
}

export default defineConfig({
  mdxOptions: {
    // deplo.build's code theme; `light` is never shown.
    rehypeCodeOptions: { themes: { light: "vitesse-black", dark: "vitesse-black" } },
    remarkPlugins: [remarkSearch, remarkPlainMarkdown, remarkStepHeadings],
    remarkStructureOptions: { types: BLOCK_TYPES },
  },
});
