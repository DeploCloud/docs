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

**A person using Deplo, never a person building it.** Every page answers one question: "how
do I use this feature?". Not why it exists, not how it works inside.

- **No internals.** No control plane, agent protocol, TLS between components, Docker network
  names, retry schedules, timers, polling, caches, encryption details or "the server does the
  asking". `concepts/how-deplo-works` says the minimum, once.
- **No "why".** A sentence that justifies a design ("so that", "for security reasons", "which
  is why") goes, unless the reader must act on it.
- **No edge cases.** If a user would not meet it in their first month, it is a row in
  `troubleshooting/` or nothing.
- **One fact, one home.** Grep before writing a fact; if another page owns it, link there.
- **Numbers only when the user can change them or they block the user**: "Rollbacks kept: 3,
  up to 20", "archives up to 4 GiB". No internal limits, no counts that change every release
  ("163 tools", "47 alerts").
- **Panel labels, not ids.** "needs **Manage notifications**", not `manage_notifications`.
  Permission ids and API or MCP names live only in `reference/capabilities` and the API reference.
- **The current version only.** No "since 0.8.2", no upgrade history: that is the release notes.

### Page shape

A guide is **about 400 words, 500 at most**. `bun scripts/docs-check.ts` enforces the budget
of each folder and the rules above it can match. Copy `getting-started/first-app`,
`guides/configure/storage` or `guides/data/backups-and-restore`.

1. `description`: what it does, one line.
2. One or two lines: what it is and where it lives (**Settings -> Storage**).
3. One `## <task>` with `<Steps>` per real task, the most common first.
4. An options table, only when there are options.
5. `## Good to know`: three bullets at most.
6. Last line: `Something wrong? See [Deploys and builds](/troubleshooting/deploys-and-builds).`

- **Troubleshooting lives only in `troubleshooting/`**, as symptom -> fix. A guide has no
  `## Troubleshooting` section.
- **`## Next steps` cards only in `getting-started/`**, where there is a path to follow.
- **A section index page only when it helps choose** (`guides/deploy`: which source fits).
  One that only lists its children is deleted: the sidebar already does that.
- **Moving or deleting a page** adds a redirect in `next.config.ts` and updates
  `scripts/search-check.ts` and `lib/beta-pages.ts`.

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
- **Diagrams: at most 3 nodes per row.** Built with `<Diagram>` (`components/diagram.tsx`, one
  file per page under `components/diagrams/`). Four nodes in a flow become two rows of two.
- **Stay inside Deplo's mission.** Your own servers, no SSH required on the happy path, no Docker
  socket exposed, the control plane never touches a host directly. Never invent a feature
  that doesn't exist in the product. If you're unsure whether something is real, check the
  `DeploCloud/deplo` repo before writing about it - `CONTEXT.md` for the vocabulary,
  `AGENTS.md` for the architecture, `docs/adr/` for the decisions, the code for the rest.
  This repo is the only place the manual lives; that one has no user docs to read.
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

## Screenshot automation

Screenshots for `content/docs/` pages are generated by a tool that lives
**outside this repo**, at `D:Downloadscreenshots` (its `AGENTS.md` has the
full pipeline). One JSON recipe per docs page drives the live panel at
`apps.idra.app` in a visible Chrome, rounds the corners, composes the shot over
a random background and writes `out/<slug>/<name>.png`.

**Status:** every page under `content/docs/` that describes panel UI has its
shots, 85 of them across 36 pages, reviewed one by one before landing here.
What is still missing, and why, is listed in that tool AGENTS.md: the server and
instance-admin pages need a login this account does not have.

Embed convention, matches the hero image in `(docs)/index.mdx`:

```mdx
import Image from "next/image";
import { basePath } from "@/lib/base-path";

<Image
  src={`${basePath}/screenshots/<page-slug>/<file>.png`}
  alt="..."
  width={1728}
  height={1080}
  className="w-full rounded-lg"
/>
```

`width`/`height` must match the actual PNG, **1728x1080** for every shot the
current tool produces. Older 1606x1088 shots are gone. Nothing here gets
committed until the user asks for it explicitly.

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
  edge of a painted card. Steps are numbered 01, 02, 03; a callout is a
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
