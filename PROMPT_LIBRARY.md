# Prompt Library

Copy-paste starting points for each phase of the README's workflow. These are
plain prompts, not magic — they work because this repo gives Claude Code the
context it needs (`CLAUDE.md`, `AGENT_READINESS_CHECKLIST.md`, the
`frontend-design` skill) to act on them well. Adjust the bracketed parts.

Two of these are also available as slash commands once you're in this repo
with Claude Code: `/migrate-page <url>` and `/audit-agent-friendly [path]`
(see `.claude/commands/`).

## Setup

Add the Playwright MCP server once, before you need to crawl anything:

```
claude mcp add playwright -- npx -y @playwright/mcp@latest
```

This is what lets Claude Code actually open pages and read them, rather than
guessing at what an old site contains from a URL alone.

## Phase 1 — Migration

> "Crawl [old-site.com] page by page starting from the sitemap. For each page,
> extract the heading, body content, and any images with their alt text.
> Save each as a Markdown file with a `sourceUrl` frontmatter field pointing
> back to the original, so we can build the redirect map afterward. Don't
> touch styling yet — content only."

> "Here's a CSV export from our old CMS: [paste or attach]. Propose a content
> collection schema in `src/content.config.ts` that captures every field this
> export has, then convert the first 5 rows so I can check the mapping before
> you do the rest."

> "Compare this list of old URLs against the new page structure we've agreed
> on, and draft the `redirects` object for `astro.config.mjs`. Flag any old
> URL you can't confidently map — don't guess."

> "I want to keep our current visual design, not redesign. Inspect
> [old-site.com]'s actual rendered CSS — primary and accent colors, heading
> and body fonts, border-radius on cards/buttons, section spacing — and write
> them as CSS variables into `src/styles/global.css`. Mirror the same values
> in `CLAUDE.md`'s design system table and
> `.claude/skills/frontend-design/frontend-design.md`, so every page you build
> afterward matches the existing brand instead of inventing a new one."

## Phase 2 — Project setup

> "Read CLAUDE.md and confirm you understand the brand, the stack, and the
> agent-readiness constraints before we start. Ask me anything that's
> ambiguous or missing."

## Phase 3 — Content structure

> "We have these content types: [list them]. Propose a
> `src/content.config.ts` schema for each — typed fields, sensible defaults,
> nothing required that won't always be available."

> "Write a new blog post about [topic], matching the tone of
> `src/content/blog/hello-world.md`, and add it to the collection with
> correct frontmatter."

## Phase 4 — Design & build

> "Build the [page name] page. Here's the content: [paste or reference a
> file]. Follow the `frontend-design` skill for layout and visual language.
> Use an Astro component unless something here genuinely needs client-side
> interactivity — if it does, tell me what and why before adding a React
> island."

> "Review `src/pages/` for any component that ended up with inline hex colors
> instead of the CSS variables in `global.css`, and fix them."

## Phase 5 — Agent-readiness

> "Run `/audit-agent-friendly` against every page in `src/pages/` and every
> collection entry, and fix everything that fails Level 1 and Level 2 without
> asking — those are mechanical. For Level 3, tell me what's missing before
> you touch `llms.txt` or `robots.txt`, since those describe the whole site."

> "Add JSON-LD FAQPage schema to [page] based on its visible FAQ section —
> match the questions and answers exactly, don't paraphrase them."

## Phase 6 — Deployment

> "Walk through `AGENT_READINESS_CHECKLIST.md` Level 3 against the deployed
> URL, not localhost, and report anything that's different in production
> (canonical URLs, sitemap, absolute vs. relative asset paths are the usual
> suspects)."

## General debugging

> "This page looks different from the others in [specific way]. Diff it
> against a page that looks right and tell me what's actually different —
> don't just restyle it from scratch."
