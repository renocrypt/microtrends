# Article Format

Every signal report lives at `src/content/microtrends/{slug}/index.mdx`.

## Frontmatter

All fields are required. The schema in `src/content.config.ts` validates at build time.

```yaml
---
title: "Descriptive title"
signal: "1-2 sentence signal description"
category: "Category name"
confidence: "emerging" | "growing" | "accelerating"
timeHorizon: "Time estimate to inflection"
date: 2026-03-15                     # ISO YYYY-MM-DD, used for sorting
evidence: "Data-backed evidence paragraph"
counter: "Credible counter-argument"
implication: "What happens if this continues"
sources:
  - "Source label https://url"       # URL at end, rendered as clickable link
  - "Source without URL"             # Rendered as plain text
---
```

Notes:
- No `layout` field. The dynamic route handles layout assignment.
- Date must be ISO. Display formatting happens at render time via `toLocaleDateString()`.
- Source format: `"Display text https://full-url"`. The layout uses a regex to split the trailing URL from the label.

## Body Structure

Three h2 sections, always in this order:

```markdown
## Why this matters
Opening context. Stakes. Background.

## The data
Evidence, analysis, charts.
Use h3 subsections for multiple data angles:

### Subsection title
Narrative + chart.

### Another subsection
More narrative + chart.

## What to watch next
- Forward-looking bullet
- Another signal to monitor
```

Do NOT create custom h2 section names. Add depth with h3s under "The data", not with extra h2s.

## Chart Imports

Import from the article's own `charts/` directory, placed after frontmatter and before the first heading:

```mdx
import ChartName from './charts/ChartName.astro';
```

Place components inline between narrative paragraphs:

```mdx
### Where mandates stand

Narrative introducing the chart.

<ChartName />

Narrative analyzing what the chart shows.
```

## Writing Style

### Do
- Spell out abbreviations on first use: "Women's Health Initiative (WHI)", then "WHI"
- Cite specific numbers with source attribution
- Use varied sentence structure. Short for impact. Longer for context.
- Include counter-signals. Every article must acknowledge what could disprove the thesis.
- Use periods, commas, colons, semicolons for natural punctuation

### Avoid
- Em dashes. Restructure the sentence instead.
- Filler phrases: "It's worth noting", "In the landscape of", "It remains to be seen", "Interestingly"
- Numbered lists for items that follow `1. **Bold label**: explanation` unless the order genuinely matters
- Hedging language that adds nothing: "arguably", "perhaps", "somewhat"
- Trailing summaries. The reader can see the content. Don't restate it.

## Adding a New Article

1. Create folder: `src/content/microtrends/{slug}/`
2. Create `index.mdx` with the frontmatter above and the three-section body
3. The article auto-appears on `/signals` (sorted by date) and in RSS
4. If charts are needed, see `docs/chart-patterns.md`
