# [Your Company] — Website Project Guide

> This is a template. Fill in the bracketed sections for your own company before
> you start prompting Claude Code — the more precise this file is, the less you
> have to repeat yourself in every session. Delete this blockquote once you're done.

## Project Overview
[One paragraph: what the company does, who the site is for, what market/language.]

**Domain:** [yourdomain.com]
**Hosting:** [Cloudflare Pages / Netlify / Render / GitHub Pages — pick one, all are free for static sites]
**Stack:** Astro 5 + React (islands) + Tailwind CSS v4

## Commands
- `npm run dev` — start dev server
- `npm run build` — production build to `./dist/`
- `npm run preview` — preview the production build locally
- `npm run check` — TypeScript/Astro diagnostics

## Architecture
- **Framework:** Astro 5, static output, file-based routing (`src/pages/`)
- **Content:** Astro Content Collections (`src/content.config.ts`) — every page type
  that repeats (blog posts, case studies, services, team members, FAQs) is a
  content collection, not a database table. Adding content means adding a
  Markdown file, not opening an admin panel.
- **Styling:** Tailwind CSS v4. Define your brand's colors, type scale and
  spacing as CSS custom properties in `src/styles/global.css` — don't hardcode
  hex values in components.
- **Interactivity:** React components, hydrated only where needed
  (`client:load`, `client:visible`, `client:idle`). Everything else stays
  static HTML with zero shipped JavaScript. This is the biggest lever for
  both page speed and hosting cost.

## Design system
[Fill in: brand colors as CSS variables, font families, spacing scale, border-radius
convention, button variants. Keep this short — a table beats a paragraph.]

| Token | Value |
|---|---|
| `--color-brand` | `#___` |
| `--color-ink` | `#___` |
| `--font-sans` | `___` |
| `--radius` | `___` |

## Agent-readiness constraints (non-negotiable)
These apply to every page and every component, no exceptions:

1. **Semantic HTML.** `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`,
   `<footer>` — never a `<div>` where a semantic element exists. A screen reader
   or an LLM parsing the DOM should be able to tell what a block *is* without
   reading its class names.
2. **Exactly one `<h1>` per page**, and no skipped heading levels (no `<h2>`
   straight to `<h4>`).
3. **Every `<img>` has a real, descriptive `alt`.** Not the filename, not "image".
4. **Every page has a `<meta name="description">`** that's actually written for
   that page, not a copy-pasted default.
5. **JSON-LD structured data on every page**, matching the page's real content
   type (`Organization`, `Article`, `Service`, `FAQPage`, `BreadcrumbList`).
   See `src/layouts/Base.astro` for the pattern.
6. **`llms.txt` in `public/` stays current.** When you add a new page or
   content collection, add a line for it. This is the file AI agents read to
   understand what's on the site without crawling every page.
7. **`robots.txt` explicitly allows AI crawlers** (GPTBot, ClaudeBot,
   PerplexityBot, etc.) unless you have a specific reason to block one.
8. **No content hidden behind client-side JS that isn't in the initial HTML.**
   If an agent (or a user with JS disabled) can't read it in the raw response,
   it doesn't count as content.

See `AGENT_READINESS_CHECKLIST.md` for the full checklist to run before shipping
any page.

## What NOT to do
- Don't add a CMS backend, a database, or an admin login "for convenience" —
  the entire point of this stack is that content lives in Git as files.
- Don't hardcode brand colors inline — use the CSS variables.
- Don't ship a component's JavaScript to the whole page when only that
  component needs interactivity (that's what islands are for).
- Don't skip the agent-readiness constraints above "for now, will fix later" —
  they take minutes to do right the first time and hours to retrofit later.

## Conventions
- **Content:** every collection lives in `src/content/<collection>/` as
  Markdown with a typed frontmatter schema defined in `src/content.config.ts`.
- **Images:** put originals in `public/assets/`, reference with absolute paths
  (`/assets/...`), prefer AVIF/WebP.
- **Redirects:** if you're migrating from an old site, put every old-URL →
  new-URL redirect in `astro.config.mjs` before you take the old site down —
  see the README's migration section.
