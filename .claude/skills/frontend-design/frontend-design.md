---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces that match this project's brand identity, instead of generic "AI slop" defaults.
type: skill
---

# Frontend Design Skill

> Fill in the bracketed sections with your own brand before relying on this
> skill — it's what keeps every page Claude Code builds visually consistent
> with every other page, instead of each one reinventing its own look.

## Brand context

- **Framework:** Astro 5 + React + Tailwind CSS v4
- **Fonts:** [heading font] for headings, [body font or system sans] for body text
- **Colors:** use the CSS custom properties in `src/styles/global.css`
  (`--color-brand`, `--color-ink`, `--color-muted`, `--color-surface`) — never
  hardcode a hex value in a component
- **Style:** [one line: e.g. "premium B2B, minimal, no visual clutter" or
  "playful, high-contrast, bold type"]
- **Language:** [content language(s)]
- **Legacy CSS:** if you migrated from another CMS and kept its stylesheet
  around during the transition, name it here and mark it do-not-touch —
  new styles go through Tailwind only

## Design thinking

Before writing a component, commit to a direction — don't let each page
invent its own:
- **Purpose.** What problem does this interface solve, and who uses it?
- **Tone.** Match the brand context above; adjust intensity per component,
  not the direction itself.
- **Constraints.** Astro components by default, React only where a page
  genuinely needs client-side interactivity (see `CLAUDE.md`'s "What NOT to
  do" section).
- **Differentiation.** What makes this specific page memorable rather than a
  template default?

## Aesthetics guidelines

- **Typography.** Use the brand's heading font consistently. Avoid falling
  back to generic defaults (Inter, Roboto, Arial) unless that's the actual
  brand choice.
- **Color.** Only the CSS variables from `global.css` — if a new color is
  needed, add it as a token there first, don't inline a one-off hex value.
- **Motion.** CSS transitions for hover/simple states. Reach for a JS motion
  library only for scroll-triggered or staggered effects that CSS genuinely
  can't do.
- **Spatial composition.** Generous whitespace, consistent section padding.
  Occasional asymmetry is fine; accidental inconsistency is not.
- **Backgrounds.** Subtle, restrained — a light border or soft shadow reads
  as "designed"; a heavy gradient or drop shadow on every card reads as
  generated.

## Component patterns

Define your actual values once you have them — this is what keeps every
component built by Claude Code visually consistent:

```
Cards:        border: 1px solid var(--color-border); border-radius: var(--radius); padding: 2rem;
Tags/badges:  background: [tint of brand color]; color: var(--color-brand); font-size: 0.72rem; padding: 4px 10px; border-radius: 999px;
Section label: uppercase, var(--color-brand), font-size: 0.75rem, letter-spacing: 0.1em
CTAs:         background: var(--color-ink); color: white; padding: 14px 32px; border-radius: var(--radius);
Section:      padding: 80px 5%; max-width: 1200px; margin: 0 auto;
```

## Rules

- Content in [language(s)]
- Prefer Astro components; React only for interactivity
- New styles via Tailwind + the CSS variables in `global.css`, not inline hex
- Match the existing page structure: `Base` layout + `Navbar` + `Footer`
- Mobile-first responsive design
