<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Documentation writing rules

These rules apply to every page under `content/docs/`. They are not optional style
suggestions, they are the bar every doc page is reviewed against. The API reference
(`content/docs/api-reference/`, generated) is for developers and may stay technical; every
other page follows "Who reads this" below.

### Who reads this

**A person in a hurry who would rather not read.** Every page answers one question: "how do I
do this?". Open with the first click, and stop when the thing is done. Somebody who wants to
deploy an app reads how to deploy it, then a small table for when it fails. Nothing else.

- **No concept, no purpose, no "why".** Not what the feature is for, not how it works inside,
  not the reason behind a rule. A sentence the reader does not act on goes.
- **No internals, limits or edge cases.** They go in the page's notes for agents, below.
- **Write for somebody who does not know Docker, DNS or YAML.** A technical word stays only
  when it is on the button they click.
- **One fact, one home.** Grep before writing a fact; if another page owns it, link there.
- **Panel labels, not ids.** "needs **Manage notifications**", not `manage_notifications`.
- **The current version only.** No "since 0.8.2", no upgrade history: that is the release notes.

### Page shape

A guide is **150 to 300 words, 350 at most**. Copy `guides/deploy/index`,
`guides/configure/storage` or `guides/networking/domains-and-https`.

1. `title`: the words a person types in search. `description`: what they can do here, one line.
2. At most one sentence, with where it lives (**Settings -> Storage**).
3. The most common task: `## <verb + thing>` with `<Steps>`, one action per step, and what you
   see when it worked.
4. Other tasks only if many people do them. Options in one table.
5. `## If it does not work [#if-it-does-not-work]`: "You see | Do this", 2 to 5 rows, with the
   exact message. A failure lives on the page of the task that fails; `troubleshooting/` keeps
   only what a reader meets without knowing which page they need.
6. `<Callout type="warn">` only when data, money or access can be lost.

- **No "Good to know", no "Something wrong?" line, no "Next steps"** outside `getting-started/`.
- **A section index page only when it helps choose** (`guides/deploy`: which source fits).
- **Moving or deleting a page** adds a redirect in `next.config.mjs`. Installed panels open our
  addresses and their `#anchors` forever (`lib/docs.ts` in `DeploCloud/deplo`; check with its
  `scripts/check-docs-links.mts <this folder>`), so an anchor in use never disappears.
- **Every step is clicked in a real panel before it ships**, never written from the code alone.

### Notes for AI agents

`content/agents/<page path>.md`, one per page, English only, never shown on the site. Every page
is also plain Markdown at its address plus `.mdx` (listed in `/llms.txt`): the page, then these
notes under "Details for agents" (`lib/get-llm-text.ts`).

- **What the page leaves out:** exact behaviour, defaults, limits, states, permission ids with
  their labels, GraphQL operations, MCP tools, flags, variables, error strings and their cause,
  what an agent must ask before doing.
- **Do not repeat the page.** `###` headings, lists and tables, 150 to 1000 words.
- **Only facts checked in the code.** A wrong note is worse than none: an agent acts on it.

`bun scripts/docs-check.ts` checks all of this: word budgets, missing translations, missing
notes, broken links and anchors, pictures nobody shows. Run it before every commit.

### Style

- **Clear, direct, as simple as possible.** When a technical term is genuinely needed, use
  it plainly, don't dilute it with a weak explanation, and don't wrap it in jargon that
  isn't needed.
- **No walls of text.** Short sentences, one concept per block, lists instead of long
  paragraphs, more concrete examples (real commands, real values, real snippets) than prose.
- **The product is `Deplo`, with a capital D.** Always, in every sentence a reader sees -
  page titles, body copy, callouts, alt text, commit messages. Lowercase `deplo` survives
  only as a machine token something matches on: the `deplo` Docker network, the `deplo`
  container and Postgres role, `deplo-agent`, `deplo.build`, `/opt/deplo`, the
  `deplo.example.com` panel address, and the MCP server name in `claude mcp add`. If changing
  the case would change what a command does, it stays lowercase.
- **Concrete examples, never abstract placeholders.** Write `https://deplo.example.com/api/graphql`,
  not `https://<deplo>/...`; `deplo-cb00710a.deplo.site` (IP `203.0.113.10`), not
  `deplo-<hex>.deplo.site`. Placeholders stay only for secrets (`<token>`) and command synopses.
- **No diagrams.** A page that needs one explains too much.
- **Stay inside Deplo's mission.** Your own servers, no SSH required on the happy path, no Docker
  socket exposed, the control plane never touches a host directly. Never invent a feature
  that doesn't exist in the product. If you're unsure whether something is real, check the
  code of `DeploCloud/deplo` before writing about it. This repo is the only place the manual lives.
- **Use the available Fumadocs components** (all pre-registered in `mdx-components.tsx`, no
  import needed except icons for `Card`):
  - `Callout` for a tip, warning, or note
  - `Steps` / `Step` for a sequential procedure
  - `Tabs` / `Tab` for alternatives (OS, package manager, plain vs. secret, ...)
  - `TypeTable` for field/type/description reference tables (env vars, capabilities, ports,
    config keys)
  - `Accordions` / `Accordion` only for long lookup lists a reader never searches for (the
    MCP tool tables). Search skips their content and a hit cannot open one, so a symptom, a
    FAQ entry or a reference group gets a heading instead
  - `Cards` / `Card` for the "Next steps" of a `getting-started/` page
    Don't force a component where a plain paragraph or a normal markdown table already reads
    fine.
- **Show every Node package manager.** Any example that runs a Node command (`install`,
  `run dev`, etc.) gets a `Tabs` with bun, pnpm and npm variants, not just one.
- **Hyphen only, never an em dash or en dash**, in any doc content (same rule as chat).
- **Beta callout needs the title chip too.** Any page carrying the standard
  `<Callout type="info" title="Beta">This feature is in beta...</Callout>`
  card must also render the `BETA` chip next to its H1 and the flask in the sidebar. The card
  lives in the `.mdx` content; the chip and the flask both read the one `BETA_PAGES` set in
  `lib/beta-pages.ts`, so adding or moving a page with this callout means adding or updating its
  URL there. They must never be out of sync.
- **A feature behind the beta switch is beta.** One behind **Settings -> Platform -> General -> Beta features** gets the Beta
  card on every page it owns; a section of it inside another page says
  **Beta** inline instead, since the card would mark the whole page.

## Every page exists in six languages

English at the root (`/docs/guides/deploy`), then `/docs/it`, `/es`, `/de`, `/fr` and `/pt-br`
(`lib/i18n.ts`). **A change that adds or edits a page ships its five translations in the same
commit.** An English-only edit leaves the other languages stale, and nothing flags it.

- **A translation sits beside its page:** `deploy.mdx`, `deploy.it.mdx`, `deploy.pt-br.mdx`. A
  `meta.json` gets `meta.it.json` too, repeating every field and translating only `title`,
  `description` and the `---separators---`.
- **A missing translation shows the English page** with a "not translated yet" notice, its
  canonical pointing at the English one. The **API reference stays English** on purpose.
- **Every heading keeps its English anchor:** `## Aggiungi un dominio [#add-a-domain]`, so
  `#anchors` in links and in `scripts/search-check.ts` work in every language.
- **Links stay English.** `[Deploy](/guides/deploy)` in a translation opens `/it/guides/deploy`
  by itself (`mdx-components.tsx`); only a raw `<a href={`${basePath}/...`}>` takes the
  language by hand.
- **Panel labels are the panel's own translation**: the same key in
  `DeploCloud/deplo` `lib/i18n/messages/<locale>/` as the English label in `messages/en/`.
- **Words and voice follow the panel's glossaries** (`lib/i18n/glossary/<locale>.md` in
  `DeploCloud/deplo`): App, Environment, Project and deploy are never translated; it, es, de
  use the informal you, fr "vous" (with a non-breaking space before `: ; ! ?`), pt-BR "você".
  Code, commands, file names, variables and URLs never change.
- **UI text** (labels outside the pages) is in `messages/<locale>.json`, keyed by the English
  text; fumadocs-ui reads its own keys from the same files.
- The proxy (`proxy.ts`) sets no cookie: deplo.build promises its visitors none.
- **An English URL opens in the visitor's language**: `browserLanguage()` in the root layout
  takes the language switcher's last pick (local storage, shared with the site) or the browser's.
  In the browser on purpose: Cloudflare keeps one body per URL.

## Search (Ctrl+K)

The index and ranking are ours: `source.config.ts` decides what a page contributes,
`lib/search.ts` ranks it (stop words, plurals, `ALIASES`, section weight).

- **Indexed:** title, description, headings, paragraphs, table rows, `TypeTable` rows, once
  per language: a search finds the pages of the language it is typed in.
- **Skipped:** `Accordions`, `Cards`, raw `<a>` links, "Next steps" / "See also", lines that
  only point elsewhere ("See [Update] for more.") and fragments under two words.
- **Name things the way readers type them.** A page is found by its title, description and
  headings, so use the panel's own words there: "Docker cleanup", not only "Server cleanup".
- **After touching search or renaming a heading**, run `bun scripts/search-check.ts
  http://localhost:3000` against `bun dev`. It lists real queries and the page each must find.

## Screenshots

Made by a tool **outside this repo**, `D:\Progetti\deplo\deplo-screenshots` (its `AGENTS.md` has
the pipeline): one JSON recipe per page drives a panel in a hidden Chrome and composes the shot
over the brand's liquid paint.

- **0 to 2 per page**, only where a picture saves the reader from searching.
- **The ground is the site's own art** (`bg.mjs`, drawn from `fluid()` in `DeploCloud/deplo-web`),
  in one of its five tones. All the shots of a page share a tone (`"tone"` in the recipe), and
  two pages next to each other in the sidebar never do.
- **Never a real domain, address, repository or person** in a picture: use a panel with made-up data.
- A panel screen that changes takes its picture with it: retake it in the same change.

```mdx
<Screenshot src="automatic-dns/01-connect-cloudflare" alt="what the picture shows" />
```

## Styling

- **The docs look like deplo.build, dark only.** Pure black, white, one grey (`#a2a2a2`), lines
  `#2b2b2b`, raised `#121212`, Geist and Geist Mono (`app/fonts/`). Tokens are at the top of
  `app/global.css`. Do not set a button's weight at a call site.
- **Colour is rare, and two neighbours never share one.** The night band (`PageBand`) opens the
  home and nothing else. `CtaCard` is the one painted card of the page it is on. A `FeatureCard`
  has its own drawing and colour from the site. The 404 is the site's (`error-page-content.tsx`
  there). Every other page, its title and the footer stay black.
- **Shapes:** pills for buttons (`lib/button-styles.ts`), search, tabs, chips and socials;
  `rounded-2xl` boxes with a 1px line, the `tile` class for a new one. `painted` gives the double
  edge of a painted card. Steps are numbered 01, 02, 03; a step's title is one bold line, left out of
  "On this page" (`remarkStepHeadings`), and a one-line step needs none. A callout is a
  rounded tint with no bar.
  No eyebrow above a title: a label goes next to it, as in `CtaCard`.
- **The sidebar has no boxes and no icons:** search is a row, Docs and API Reference are two
  tabs (`SidebarTabs`). A page or `meta.json` takes no `icon`; the beta flask is the only one.
- **Sized for a 1920px screen.** `--fd-layout-width` is 120rem, the sidebar and
  TOC grow to 300px past 1536px, the article is 1000px. All set at the top of
  `app/global.css`; the footer reads the same variables.
- **The footer has the site's content, on black** (`SiteFooter`, links in `lib/site.ts`). The
  header stays Fumadocs' own navbar, not the site's. The site's copy lives in its
  CMS: when its footer changes, update `lib/site.ts` by hand (the GitHub star threshold in
  `components/github-badge.tsx`, the language flags in `public/flags/`). The primary button
  takes `CtaChevron`, the same GSAP hover as the site.
- **No white line thinner than 2px**, the site's rule (2026-12-18): a border,
  ring, divider or SVG stroke in pure or near-white is never 1px as rendered.
  `fd-primary` is white, so `border-fd-primary` and `stroke-fd-primary` need
  2px or another colour (the site blue is `fd-info`). Fills and lucide icons
  are not lines.

## Comments and commits

Code comments are few and short, **hard cap about 3 lines per block**. No file-header essays,
no design narratives. Where a page already explains something, one link replaces the
paragraph: `// https://deplo.build/docs/<section>/<page>`. Pragmas, `@ts-expect-error` and
`eslint-disable` are code and stay untouched.

Commits are [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):
`type(scope): imperative lowercase summary`. **Title 50 characters or fewer, no trailing
period.** Body only when the why does not fit the title, 2-3 lines at most. Commit straight to
`main`; never create a branch.

**Never name a competitor** in a comment, a string, or page content.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
