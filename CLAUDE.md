# Microtrends Healthcare

A content-driven static site for healthcare microtrend signal reports. No CMS. Content lives in MDX files with schema-validated frontmatter. Astro content collections handle discovery, sorting, and routing automatically.

## Quick Reference

- **Dev server**: `npm run dev` (localhost:4321)
- **Build**: `npm run build` (static to `./dist/`)
- **Deploy target**: GitHub Pages at `health.renocrypt.com`
- **Stack**: Astro v6, Tailwind CSS v4, MDX, Plotly.js

## What Lives Where

```
src/content/microtrends/{slug}/index.mdx → Article content (frontmatter + body)
src/content.config.ts                    → Collection schema (validates frontmatter at build)
src/components/charts/{slug}/            → Article-specific chart components + data
src/components/charts/PlotlyColors.ts    → Shared chart theme (all charts import this)
public/data/                             → CSV datasets fetched by charts at runtime
src/pages/microtrends/[...slug].astro    → Dynamic route (renders any article)
src/pages/signals.astro                  → Listing page (auto-sorts by date, newest first)
```

## Common Tasks

**Writing a new article?** Read `docs/article-format.md`
**Building charts for an article?** Read `docs/chart-patterns.md`
**Changing colors, fonts, or dark mode?** Read `docs/design-system.md`
**Understanding project architecture?** Read `docs/content-architecture.md`

## Principles

1. **Content in content, charts in components.** Article MDX lives in `src/content/microtrends/{slug}/`. Chart components and their data live in `src/components/charts/{slug}/`. CSV files for runtime fetch go in `public/data/`. This split is required because Astro content collections cannot resolve component imports from within `src/content/`.
2. **Frontmatter is the source of truth.** The signals page, RSS feed, and OG tags all derive from frontmatter fields. No manual data arrays to maintain.
3. **Schema enforces consistency.** The Zod schema in `content.config.ts` validates every field at build time. If frontmatter is wrong, the build fails.
4. **Newest first.** Dates are ISO format (`YYYY-MM-DD`). The signals page and RSS auto-sort descending.
5. **No AI slop.** Spell out abbreviations. Vary sentence length. Avoid em dashes. Cite data with sources. See `docs/article-format.md` for full writing style guide.
