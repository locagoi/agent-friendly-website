# Agent-Readiness Checklist

Run through this before you ship any new page, and again before launch. It's
organized in three levels — do them in order, each one builds on the last.

## Level 1 — Basics (do this for every single page)

- [ ] Semantic HTML: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`,
      `<footer>` used correctly, not generic `<div>`s
- [ ] Exactly one `<h1>`, no skipped heading levels
- [ ] Every image has a descriptive `alt` attribute
- [ ] Every page has a unique, hand-written `<meta name="description">`
- [ ] Every page has a `<title>` that describes that specific page
- [ ] Internal links use real `<a href>`, not JS-only click handlers
- [ ] Page is readable with JavaScript disabled (view source, not just DevTools —
      the initial HTML response is what most crawlers and agents actually see)

## Level 2 — Schema markup (do this once you have Level 1 solid)

- [ ] `Organization` JSON-LD on every page (usually in the shared layout)
- [ ] `Article` JSON-LD on blog posts / long-form content
- [ ] `Service` JSON-LD on service/product pages
- [ ] `FAQPage` JSON-LD on any page with a visible FAQ section
- [ ] `BreadcrumbList` JSON-LD on pages that are more than one level deep
- [ ] Validate every schema type with Google's Rich Results Test or
      schema.org's validator — a syntax error means it's silently ignored

## Level 3 — AI discovery (do this before launch)

- [ ] `llms.txt` at the site root: a short, machine-readable summary of what
      the site is and a list of its most important pages with one-line
      descriptions. Keep it current as content is added.
- [ ] `robots.txt` explicitly allows AI crawlers (`GPTBot`, `OAI-SearchBot`,
      `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`,
      `PerplexityBot`, `Google-Extended`, etc.) — the default of "not
      mentioned" is not the same as "allowed" for every crawler
- [ ] `sitemap.xml` exists and is referenced in `robots.txt`
- [ ] Canonical URLs are set correctly on every page (matters a lot if you
      run multiple languages/locales)
- [ ] Optional, once the above is solid: an OpenAPI spec if you expose an API,
      or an A2A agent card at `/.well-known/agent.json` if you want agents to
      be able to interact with the site programmatically

## Verifying it worked

The fastest check: fetch a page with `curl` (no JS execution) and read the raw
HTML. If the content you care about — headings, body copy, prices, FAQ
answers — isn't in that response, no agent and no crawler will see it either,
no matter how good it looks in a browser.

```bash
curl -s https://yourdomain.com/some-page | grep -A2 "<h1"
```
