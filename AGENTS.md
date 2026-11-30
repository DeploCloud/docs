<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Documentation writing rules

These rules apply to every page under `content/docs/`. They are not optional style
suggestions, they are the bar every doc page is reviewed against.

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
  - `Cards` / `Card` for outbound links at the end of a page ("See also")
    Don't force a component where a plain paragraph or a normal markdown table already reads
    fine.
- **Show every Node package manager.** Any example that runs a Node command (`install`,
  `run dev`, etc.) gets a `Tabs` with bun, pnpm and npm variants, not just one.
- **Hyphen only, never an em dash or en dash**, in any doc content (same rule as chat).
- **Beta callout needs the title chip too.** Any page carrying the standard
  `<Callout type="info" title="Beta">This feature is currently beta/experimental...</Callout>`
  card must also render the `BETA` chip next to its H1 and the flask in the sidebar. The card
  lives in the `.mdx` content; the chip and the flask both read the one `BETA_PAGES` set in
  `lib/beta-pages.ts`, so adding or moving a page with this callout means adding or updating its
  URL there. They must never be out of sync.
- **An experiment is beta.** A feature behind **Settings -> Deplo -> Advanced -> Experiments** gets the Beta
  card and the `Experiment` card on every page it owns; a section of it inside another page says
  **Beta** inline instead, since the card would mark the whole page.

## Search (Ctrl+K)

The index and ranking are ours: `source.config.ts` decides what a page contributes,
`lib/search.ts` ranks it (stop words, plurals, `ALIASES`, section weight).

- **Indexed:** title, description, headings, paragraphs, table rows, `TypeTable` rows.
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

- **Fonts match deplo.build exactly.** Funnel Sans 400/500/600, Funnel Display
  500/600/700 for headings, `antialiased`, and `font-synthesis-weight: none` so a
  missing cut never renders as a fake bold halo. Every button is 500, the site's
  two (`lib/button-styles.ts`) and Fumadocs' own alike. Do not set a weight at a
  call site.
- Headings, chips and table headers are free to stay bold. The rule is about
  buttons only.
- **The docs look like deplo.build.** Pills (`rounded-full`) for the site's two
  buttons (`lib/button-styles.ts`, plus the 404 one), the GitHub badge, the
  socials and every chip. Every box is rounded (`rounded-xl`, Fumadocs' own
  radii): a new one gets the `tile` class. No L marks on corners, no eyebrow
  above a title: a label goes next to it, as in `CtaCard`.
- **The blueprint is the site's:** solid `#1a1a1a` rails along the sidebar and
  the TOC, an inward tick (`rail-ticks`) where a line meets one, and the
  isometric grid behind every page title (`IsoHero`, also used by the home hero
  in `index.mdx`). Never a dashed rail.
- **Sized for a 1920px screen.** `--fd-layout-width` is 120rem, the sidebar and
  TOC grow to 300px past 1536px, the article is 1000px. All set at the top of
  `app/global.css`; the footer and the ticks read the same variables.
- **The footer mirrors the site's** (`SiteFooter`, links in `lib/site.ts`). The
  header stays Fumadocs' own navbar, not the site's. The site's copy lives in its
  CMS: when its footer changes, update `lib/site.ts` by hand (competitor logos in
  `public/competitors/`, the GitHub star threshold in `components/github-badge.tsx`). Buttons come from `lib/button-styles.ts`,
  the primary one with `CtaChevron`, the same GSAP hover as the site.

## Comments and commits

Code comments are few and short, **hard cap about 3 lines per block**. No file-header essays,
no design narratives. Where a page already explains something, one link replaces the
paragraph: `// https://deplo.build/docs/<section>/<page>`. Pragmas, `@ts-expect-error` and
`eslint-disable` are code and stay untouched.

Commits are [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):
`type(scope): imperative lowercase summary`. **Title 50 characters or fewer, no trailing
period.** Body only when the why does not fit the title, 2-3 lines at most. Commit straight to
`main`; never create a branch.

**Never name a competitor** in a comment, a string, or page content. The one exception is the
footer's Compare column in `lib/site.ts`, a 1:1 mirror of deplo.build's.
