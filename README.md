# Microtrends Healthcare

Spotting the small signals that reshape healthcare before they become obvious.

## Tech Stack

- **Astro v6** — static site generator
- **Tailwind CSS v4** — CSS-first configuration via `@theme`
- **MDX** — rich content for microtrend signal reports
- **GitHub Pages** — hosting at `health.renocrypt.com`

## Design System

- **Fonts:** Fraunces (headings, variable weight) + Work Sans (body)
- **Palette:** Evergreen Authority — deep forest `#1A3C34`, copper `#C17F3E`, ivory `#FAFAF5`
- **Dark mode:** Class-based toggle (`html.dark`), persisted to localStorage

## Development

```sh
npm install        # Install dependencies
npm run dev        # Start dev server at localhost:4321
npm run build      # Build static site to ./dist/
npm run preview    # Preview production build locally
```

## Adding a New Microtrend

1. Add the microtrend metadata to `src/data/microtrends.ts`
2. Create a new MDX file in `src/pages/microtrends/` matching the slug
3. Use the frontmatter structure from existing articles (title, signal, category, confidence, timeHorizon, date, evidence, counter, implication, sources)
4. Follow the body structure: "Why this matters" → "The data pattern" → "What to watch next"
