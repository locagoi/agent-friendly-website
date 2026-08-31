# Agent-Friendly Website Starter

A minimal, working Astro + Tailwind starter for building a fast, content-as-Git,
agent-readable website — and a step-by-step guide for migrating one off
Webflow, WordPress, Squarespace, Wix, or any other CMS. This is the same
approach used to build [cegtec.net](https://www.cegtec.net).

**What "agent-friendly" means here:** an AI agent (ChatGPT, Claude, Perplexity,
or your own bot) can fetch a page, read its actual content in the raw HTML, and
understand what it's looking at from semantic markup and schema — without
executing JavaScript, without guessing, without hitting a paywall of client-side
rendering. Most CMS-built sites fail this today. This starter is built to pass
it by default.

**What Claude Code is for here — and what it isn't.** This starter doesn't
require Claude Code, and nothing about Astro or agent-readiness needs an AI
tool to work. What Claude Code gets you is *ease of use*: it can read your old
site, extract the content, generate the content-collection files, write
components from a description, and run through the checklist below, so the
migration takes days instead of weeks. Treat it as a fast, tireless pair
programmer, not as something doing anything you couldn't do by hand.

## Prerequisites

- Node.js 18+
- [Claude Code](https://claude.com/product/claude-code) (optional, but this
  guide assumes it) — or any other coding agent / your own two hands
- Your existing site's content, in whatever form you can get it (CMS export,
  or just the live URLs if export isn't available)

## Step 1 — Migrate off your current CMS

This is step one on purpose: almost nobody starts from a blank site. You're
moving off Webflow, WordPress, Squarespace, Wix, or something homegrown, and
that migration is the part most guides skip.

1. **Get your content out.** Options, roughly in order of preference:
   - Native export (WordPress has a built-in exporter; most platforms have
     *something*, even if it's just a CSV of pages).
   - If there's no clean export, point Claude Code (or any browser-automation
     MCP tool, e.g. Playwright) at your live site and have it crawl every page,
     extract the text content, and save it as Markdown. Ask it to also record
     every current URL — you'll need that in step 3.
   - Worst case: copy-paste. Tedious, but content is content regardless of how
     it got into a file.
2. **Inventory your page types.** Group what you found into repeatable types
   (blog posts, case studies, team members, FAQs) versus one-off pages (About,
   Contact, Pricing). Repeatable types become content collections; one-offs
   become plain `.astro` files.
3. **Don't migrate the design yet.** Get the content and structure over first.
   Redesigning and migrating content in the same step is how migrations stall
   for months — separate the two.

## Step 2 — Define your content structure

1. Fill in `src/content.config.ts` with a schema for each content type you
   found in step 1. This starter ships one example collection (`blog`) —
   copy its shape for case studies, services, team members, etc.
2. Convert each piece of content into a Markdown file with frontmatter
   matching that schema, under `src/content/<collection>/`.
3. With Claude Code: paste in a sample of your old content and ask it to
   propose a schema, then batch-convert the rest. It's mechanical work that a
   coding agent is genuinely fast at.

## Step 3 — Design and build the pages

1. Fill in `CLAUDE.md` with your brand: name, colors, fonts, tone. This file
   is what Claude Code reads at the start of every session — the more precise
   it is, the fewer times you'll have to repeat yourself.
2. Replace the placeholder tokens in `src/styles/global.css` with your real
   brand colors and fonts.
3. Build pages as Astro components (`.astro`) by default — they ship zero
   JavaScript. Reach for a React "island" (see `src/components/FaqAccordion.tsx`
   for the pattern) only for things that are genuinely interactive: calculators,
   tabs, dashboards, forms with client-side validation.
4. **301-redirect every old URL.** If you recorded old URLs in step 1, map
   each one to its new location in `astro.config.mjs`'s `redirects` option (see
   [Astro's redirects docs](https://docs.astro.build/en/guides/routing/#redirects)).
   Skipping this loses your SEO rankings and breaks every inbound link and
   bookmark that exists to your old site.

## Step 4 — Make it agent-friendly

Work through `AGENT_READINESS_CHECKLIST.md`, in order — it's split into three
levels (basics, schema markup, AI discovery) and each builds on the last.
`src/layouts/Base.astro` already has the JSON-LD pattern and canonical URL
handling; extend it, don't replace it. Fill in the placeholders in
`public/llms.txt` and `public/robots.txt` with your real domain and pages.

## Step 5 — Deploy

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. Connect it to a static host — Cloudflare Pages, Netlify, Render, and GitHub
   Pages all have a free tier that's enough for most sites. Build command is
   `npm run build`, publish directory is `dist/`.
3. Point your domain at it, verify SSL.
4. Run the site through [PageSpeed Insights](https://pagespeed.web.dev/) /
   Lighthouse and re-check `AGENT_READINESS_CHECKLIST.md`'s Level 3 items —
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
  $15–50+/month for most CMS site plans.
- **Agent-readability.** You control the exact HTML that ships — semantic
  markup, schema, and discovery files aren't fighting a page builder's
  generated `<div>` soup.

## Project structure

```
src/
  components/       Astro + React components
  content/          Content collections (Markdown + typed frontmatter)
  content.config.ts Collection schemas
  layouts/          Base.astro — shared <head>, SEO meta, JSON-LD
  pages/            File-based routes
  styles/           global.css — design tokens as CSS variables
public/
  llms.txt          Machine-readable site summary for AI agents
  robots.txt        Crawler rules, AI bots explicitly allowed
```

## License

MIT — use this however you like, commercially or otherwise. If it saved you
time, a link back to [cegtec.net](https://www.cegtec.net) is appreciated but
not required.
