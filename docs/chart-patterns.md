# Chart Patterns

Charts use Plotly.js for interactive data visualization. Each chart is a self-contained Astro component living inside its article's folder.

## File Organization

```
src/content/microtrends/{slug}/
  charts/
    SomeChart.astro          # Chart component
    AnotherChart.astro
  data.ts                    # Structured data for charts
  data/
    raw-dataset.csv          # Raw CSV files for data-heavy articles
```

Charts are article-specific. The only shared utility is `src/components/charts/PlotlyColors.ts`.

## PlotlyColors.ts (Shared Utility)

Location: `src/components/charts/PlotlyColors.ts`

Exports:
- `isDark()` - checks if dark mode is active
- `palette` - all site colors as hex values
- `getLayout(isDark)` - Plotly layout properties (background, fonts, axes) for current theme
- `plotlyConfig` - shared Plotly config (responsive, no logo, minimal toolbar)
- `observeTheme(chartId, callback)` - MutationObserver that fires on dark mode toggle
- `mandateColor(status, isDark)` - status-to-color mapping (menopause article specific, but pattern is reusable)
- `statusLabel(status)` - human-readable status labels

## Chart Component Template

```astro
---
---
<div id="unique-chart-id" style="min-height: 350px;"></div>

<script>
  // Import shared theme (adjust relative path based on depth)
  import { isDark, getLayout, plotlyConfig, observeTheme, palette }
    from '../../../../components/charts/PlotlyColors';

  async function render() {
    // Lazy-load Plotly (only when chart is needed)
    const Plotly = await import('plotly.js-dist-min');
    const dark = isDark();

    const traces = [/* ... */];
    const layout = {
      ...getLayout(dark),
      height: 350,
      // chart-specific layout overrides
    };

    Plotly.newPlot('unique-chart-id', traces, layout, plotlyConfig);

    // React to dark mode toggle
    observeTheme('unique-chart-id', (nowDark) => {
      Plotly.relayout('unique-chart-id', getLayout(nowDark));
      Plotly.restyle('unique-chart-id', {
        // updated trace colors for new theme
      });
    });
  }

  render();
</script>
```

## Requirements for Every Chart

1. **Unique container ID.** No two charts on the same page can share an ID.
2. **min-height on container.** Prevents layout shift (CLS) before Plotly renders. Use 350px for bar charts, 420px for maps.
3. **Lazy Plotly import.** Use `await import('plotly.js-dist-min')` inside the render function, not at top level. This keeps the ~1.5MB bundle from loading until needed.
4. **Dark mode support.** Every chart must call `observeTheme()` and update colors via `Plotly.relayout()` + `Plotly.restyle()`.
5. **Use site palette.** Import colors from `PlotlyColors.ts`. Never hardcode hex values in chart components.
6. **Transparent background.** Use `paper_bgcolor: 'rgba(0,0,0,0)'` so the chart inherits the page background.
7. **Responsive.** Set `responsive: true` in plotlyConfig (already included in the shared config).

## Data Files

Article-specific data lives in `data.ts` alongside the article's `index.mdx`:

```ts
// src/content/microtrends/{slug}/data.ts
export const someData = [
  { label: 'Item A', value: 42 },
  { label: 'Item B', value: 78 },
];
```

Charts import from `../data`:

```ts
import { someData } from '../data';
```

For raw datasets, use CSV files in `data/` subfolder. Parse them in the chart's `<script>` or in `data.ts`.

## Non-Plotly Visualizations

Not everything needs Plotly. Simple visualizations (timelines, stat grids) work better as HTML/CSS Astro components with Tailwind dark mode classes. This avoids loading the Plotly bundle for content that doesn't need interactivity.

Example: `MenopauseTimeline.astro` is pure HTML/CSS with Tailwind `dark:` classes. It imports data from `data.ts` in the frontmatter fence and renders server-side.
