# Content Architecture

## How Content Flows

```
src/content/microtrends/{slug}/index.mdx
        ↓ (Astro content collection with Zod schema)
src/content.config.ts validates frontmatter
        ↓
src/pages/microtrends/[...slug].astro renders through MicrotrendLayout
        ↓
src/pages/signals.astro lists all articles, sorted by date desc
src/pages/rss.xml.ts generates RSS feed
src/pages/index.astro shows article count on landing page
```

## Content Collection

Defined in `src/content.config.ts`:
- Uses `glob` loader pointing at `src/content/microtrends/`
- Matches `**/*.mdx` files
- Validates frontmatter with Zod schema (build fails if invalid)
- Collection name: `microtrends`

### Querying Articles

```ts
import { getCollection, render } from 'astro:content';

// Get all articles
const articles = await getCollection('microtrends');

// Sort newest first
const sorted = articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

// Render an article's MDX content
const { Content } = await render(entry);
```

### Article IDs and Slugs

The article ID (and URL slug) is derived from the folder name:
- Folder: `src/content/microtrends/menopause-mandate-wave/`
- ID: `menopause-mandate-wave`
- URL: `/microtrends/menopause-mandate-wave`

## Article File Structure

Content and charts are split across two directories due to Astro content collection limitations (MDX in `src/content/` cannot import components via relative paths).

```
src/content/microtrends/{slug}/
  index.mdx              # Required. Article content with frontmatter.

src/components/charts/{slug}/
  data.ts                # Optional. Structured data for charts.
  SomeChart.astro        # Chart components for this article.
  AnotherChart.astro

public/data/
  some-dataset.csv       # Optional. Raw CSV datasets fetched at runtime by charts.
```

The shared `PlotlyColors.ts` lives at `src/components/charts/PlotlyColors.ts`. Article-specific charts import it via `../PlotlyColors`.

## Dynamic Routing

`src/pages/microtrends/[...slug].astro` handles all article URLs:
- Uses `getStaticPaths()` to generate a page for each article in the collection
- Renders the article through `MicrotrendLayout.astro`
- Formats the ISO date for display

## Signals Page

`src/pages/signals.astro`:
- Queries the full collection
- Sorts by `data.date` descending (newest first)
- Renders each article as a `MicrotrendCard` component
- Shows total count of active signals

## RSS Feed

`src/pages/rss.xml.ts`:
- Queries the full collection
- Sorts by date descending
- Generates standard RSS XML with title, description, link, pubDate, categories

## Landing Page

`src/pages/index.astro`:
- Queries the collection for the article count
- Displays on the hero section

## Adding an Article (Step by Step)

1. Create `src/content/microtrends/{slug}/index.mdx`
2. Write frontmatter following the schema (see `docs/article-format.md`)
3. Write body with the three-section structure (Why / Data / Watch)
4. If charts needed: create `data.ts`, `charts/` directory, chart components
5. Run `npm run build` to validate. Schema errors will fail the build.
6. The article auto-appears on `/signals`, in RSS, and is routable at `/microtrends/{slug}`

No other files need to be touched.
