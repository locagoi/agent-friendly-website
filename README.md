# Agent-Friendly Website: an Astro and Tailwind starter that AI agents can read and edit

A minimal, working Astro + Tailwind starter for building a fast, content-as-Git,
agent-readable website, and a step-by-step guide for migrating one off
Webflow, WordPress, Squarespace, Wix, or any other CMS, with your existing
design preserved or a new one built from scratch, whichever you want. This is
the same approach used to build [cegtec.net](https://www.cegtec.net).

Beyond the working starter code, this repo also ships the process around it:
a design-consistency skill (`.claude/skills/frontend-design/`), two slash
commands for migration and auditing (`.claude/commands/`), and a
`PROMPT_LIBRARY.md` of copy-paste prompts for every phase below.

**What "agent-friendly" means here:** an AI agent (ChatGPT, Claude, Perplexity,
or your own bot) can fetch a page, read its actual content in the raw HTML, and
understand what it's looking at from semantic markup and schema, without
executing JavaScript, without guessing, without hitting a paywall of client-side
rendering. Most CMS-built sites fail this today. This starter is built to pass
it by default.

**What Claude Code is for here, and what it isn't.** This starter doesn't
require Claude Code, and nothing about Astro or agent-readiness needs an AI
tool to work. What Claude Code gets you is *ease of use*: it can read your old
site, extract the content, generate the content-collection files, write
components from a description, and run through the checklist below, so the
migration takes days instead of weeks. Treat it as a fast, tireless pair
programmer, not as something doing anything you couldn't do by hand.

## Start here

### 1. Build the site

Use this repo as a template on GitHub, or clone it:

```bash
git clone https://github.com/locagoi/agent-friendly-website.git
cd agent-friendly-website
npm install
npm run dev
```

First command in Claude Code (runs `AGENT_READINESS_CHECKLIST.md` against a page or the whole site):

```
/audit-agent-friendly
```

In Codex or Cursor, point the agent at `.claude/commands/audit-agent-friendly.md` and ask it to follow that file.

### 2. Measure AI visibility and run outbound (optional)

To measure whether AI engines cite your site, use [AI Search Skills](https://github.com/locagoi/ai-search-skills).

To run outbound with your agent, connect GTM GOAT:

1. **Sign up for GTM GOAT** on the Free plan (2,000 credits): [app.cegtec.net/register](https://app.cegtec.net/register?utm_source=github&utm_medium=repo&utm_campaign=agent-friendly-website)
2. **Connect your agent.** Sign-in runs through OAuth in the browser on first use. Clients without OAuth use the workspace key from **Extensions** in the web app ([docs](https://www.cegtec.net/en/gtm-goat/docs/interfaces/connecting-agents/?utm_source=github&utm_medium=repo&utm_campaign=agent-friendly-website)).

   **Claude Code**
   ```bash
   claude mcp add --transport http gtm-goat https://app.cegtec.net/api/mcp
   ```
   **Codex** (`~/.codex/config.toml`)
   ```toml
   [mcp_servers.gtm-goat]
   url = "https://app.cegtec.net/api/mcp"
   ```
   **Cursor** (`~/.cursor/mcp.json` or `.cursor/mcp.json`)
   ```json
   { "mcpServers": { "gtm-goat": { "url": "https://app.cegtec.net/api/mcp" } } }
   ```
3. **First command:** ask your agent to call `explain_system`, the documented first call for GTM GOAT.

## Prerequisites

- Node.js 18+
- [Claude Code](https://claude.com/product/claude-code) (optional, but this
  guide assumes it), or any other coding agent, or your own two hands
- Your existing site's content, in whatever form you can get it (CMS export,
  or just the live URLs if export isn't available)

## Step 1: Migrate off your current CMS

This is step one on purpose: almost nobody starts from a blank site. You're
moving off Webflow, WordPress, Squarespace, Wix, or something homegrown, and
that migration is the part most guides skip.

0. **Add the Playwright MCP server**, if you don't already have it, so Claude
   Code can actually open and read your old site instead of guessing:
   ```
   claude mcp add playwright -- npx -y @playwright/mcp@latest
   ```
1. **Get your content out.** Options, roughly in order of preference:
   - Native export (WordPress has a built-in exporter; most platforms have
     *something*, even if it's just a CSV of pages).
   - If there's no clean export, use the `/migrate-page <url>` command in
     this repo (see `.claude/commands/migrate-page.md`). It crawls the page
     with Playwright, extracts content, and slots it into the right content
     collection or one-off page. Run it once per page, or ask Claude Code to
     loop it over a whole sitemap.
   - Worst case: copy-paste. Tedious, but content is content regardless of how
     it got into a file.
   - More example prompts for this phase: `PROMPT_LIBRARY.md`.
2. **Inventory your page types.** Group what you found into repeatable types
   (blog posts, case studies, team members, FAQs) versus one-off pages (About,
   Contact, Pricing). Repeatable types become content collections; one-offs
   become plain `.astro` files.
3. **Decide: keep your current design, or redesign.** Both are one repo away;
   this isn't an either/or the tooling forces on you:
   - **Keep it.** Have Claude Code inspect your old site's actual CSS (colors,
     fonts, spacing, border-radius) and write those values into
     `src/styles/global.css` as tokens, mirrored in `CLAUDE.md`'s design
     system table and `.claude/skills/frontend-design/frontend-design.md`.
     Every page you build from here on then matches your existing brand
     exactly. See the prompt in `PROMPT_LIBRARY.md`.
   - **Redesign.** Skip this now, get content and structure over first, and
     define new tokens in Step 3 instead. Doing a redesign and a content
     migration in the same pass is how migrations stall for months.
     Separate the two either way.

## Step 2: Define your content structure

1. Fill in `src/content.config.ts` with a schema for each content type you
   found in step 1. This starter ships one example collection (`blog`);
   copy its shape for case studies, services, team members, etc.
2. Convert each piece of content into a Markdown file with frontmatter
   matching that schema, under `src/content/<collection>/`.
3. With Claude Code: paste in a sample of your old content and ask it to
   propose a schema, then batch-convert the rest. It's mechanical work that a
   coding agent is genuinely fast at.

## Step 3: Design and build the pages

1. Fill in `CLAUDE.md` with your brand: name, colors, fonts, tone. This file
   is what Claude Code reads at the start of every session. The more precise
   it is, the fewer times you'll have to repeat yourself.
2. Replace the placeholder tokens in `src/styles/global.css` with your real
   brand colors and fonts.
3. Fill in `.claude/skills/frontend-design/frontend-design.md` with the same
   brand details. This is what keeps every page Claude Code builds visually
   consistent with the others, instead of each page inventing its own look.
   Without it, a coding agent defaults to generic, forgettable layouts.
4. Build pages as Astro components (`.astro`) by default: they ship zero
   JavaScript. Reach for a React "island" (see `src/components/FaqAccordion.tsx`
   for the pattern) only for things that are genuinely interactive: calculators,
   tabs, dashboards, forms with client-side validation.
4. **301-redirect every old URL.** If you recorded old URLs in step 1, map
   each one to its new location in `astro.config.mjs`'s `redirects` option (see
   [Astro's redirects docs](https://docs.astro.build/en/guides/routing/#redirects)).
   Skipping this loses your SEO rankings and breaks every inbound link and
   bookmark that exists to your old site.

## Step 4: Make it agent-friendly

Work through `AGENT_READINESS_CHECKLIST.md`, in order. It's split into three
levels (basics, schema markup, AI discovery) and each builds on the last.
`src/layouts/Base.astro` already has the JSON-LD pattern and canonical URL
handling; extend it, don't replace it. Fill in the placeholders in
`public/llms.txt` and `public/robots.txt` with your real domain and pages.

## Step 5: Deploy

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. Connect it to a static host: Cloudflare Pages, Netlify, Render, and GitHub
   Pages all have a free tier that's enough for most sites. Build command is
   `npm run build`, publish directory is `dist/`.
3. Point your domain at it, verify SSL.
4. Run the site through [PageSpeed Insights](https://pagespeed.web.dev/) /
   Lighthouse and re-check `AGENT_READINESS_CHECKLIST.md`'s Level 3 items:
   `llms.txt` and `robots.txt` should be live and correct before you take the
   old site down.
5. Submit your sitemap to Google Search Console and Bing Webmaster Tools.

## Why a static Astro site instead of another CMS

- **Content ownership.** Every page is a file in your own Git repo. No export
  friction, no monthly fee to access your own content.
- **Speed.** Static HTML with near-zero JavaScript loads faster than
  anything a CMS-with-a-visual-editor can produce, because there's no
  client-side framework bootstrapping on every page.
- **Cost.** $0/month hosting on any of the static hosts above, versus
  $15 to $50+/month for most CMS site plans.
- **Agent-readability.** You control the exact HTML that ships: semantic
  markup, schema, and discovery files aren't fighting a page builder's
  generated `<div>` soup.

## Project structure

```
.claude/
  skills/frontend-design/  Design-consistency skill: fill in your brand once, every page matches
  commands/                /migrate-page and /audit-agent-friendly slash commands
src/
  components/       Astro + React components
  content/          Content collections (Markdown + typed frontmatter)
  content.config.ts Collection schemas
  layouts/          Base.astro: shared <head>, SEO meta, JSON-LD
  pages/            File-based routes
  styles/           global.css: design tokens as CSS variables
public/
  llms.txt          Machine-readable site summary for AI agents
  robots.txt        Crawler rules, AI bots explicitly allowed
PROMPT_LIBRARY.md    Copy-paste prompts for every phase below
AGENT_READINESS_CHECKLIST.md
```

## License

MIT. Use this however you like, commercially or otherwise. If it saved you
time, a link back to [cegtec.net](https://www.cegtec.net) is appreciated but
not required.
