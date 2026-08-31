---
description: Crawl one page of an old site (Webflow/WordPress/etc.) and turn it into content for this project.
argument-hint: <old-page-url>
---

Migrate this page into the new site: $ARGUMENTS

0. If this is the first page you're migrating and it hasn't been decided yet,
   ask whether the goal is to **keep the existing visual design** or to
   **redesign**. If keeping it, also extract the page's actual colors, fonts,
   and spacing via Playwright and write them into `src/styles/global.css`,
   `CLAUDE.md`, and `.claude/skills/frontend-design/frontend-design.md` before
   continuing — every later page should match this exactly, not approximate it.
1. Use the Playwright MCP server to navigate to the URL and take a snapshot.
2. Extract the actual content: headings, body copy, images (with their real
   alt text if present, otherwise write a real descriptive one), any
   structured data (FAQ pairs, metrics, list items).
3. Decide whether this page belongs in an existing content collection
   (check `src/content.config.ts`) or should be a one-off `.astro` page.
   - If it fits a collection schema, create the Markdown file under
     `src/content/<collection>/` with frontmatter matching that schema.
   - If it's a one-off, create the `.astro` file under `src/pages/`,
     following the `frontend-design` skill and matching `Base` + `Navbar` +
     `Footer` structure used elsewhere in the project.
4. Record the mapping from the old URL to the new URL in a running list (ask
   me where to keep it if one doesn't exist yet — e.g. a `MIGRATION_MAP.md` at
   the repo root) — this becomes the `redirects` entry in `astro.config.mjs`
   before the old site goes offline.
5. Do not invent content that wasn't on the original page. If something is
   ambiguous (which collection it belongs in, what the alt text should say),
   ask instead of guessing.
