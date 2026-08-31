---
description: Run the AGENT_READINESS_CHECKLIST.md against a page (or the whole site) and report what fails.
argument-hint: [path-or-url, default: /]
---

Audit agent-readiness for: ${ARGUMENTS:-/}

Work through `AGENT_READINESS_CHECKLIST.md` level by level. For each item,
verify it against the **raw HTML response**, not the rendered browser DOM —
that's what crawlers and agents actually see:

```bash
curl -s <url or local dev server path>
```

Report, per level:

- **Level 1 (basics):** exactly one `<h1>`, no skipped heading levels,
  every `<img>` has a real `alt`, `<meta name="description">` is unique and
  page-specific, content is present without executing JS.
- **Level 2 (schema markup):** JSON-LD is present, has the right `@type` for
  this page (`Article`, `Service`, `FAQPage`, etc.), and is valid JSON —
  a syntax error here means it's silently ignored by consumers.
- **Level 3 (AI discovery):** if auditing the whole site — `llms.txt` and
  `robots.txt` exist, `robots.txt` explicitly allows AI crawlers, sitemap is
  referenced and current.

For anything that fails, fix it directly rather than just reporting it,
unless the fix requires a content or design decision only I can make — in
that case, ask.
