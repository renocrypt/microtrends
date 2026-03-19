# Design System

## Color Palette (Evergreen Authority)

Defined in `src/styles/global.css` under `@theme`.

### Light Mode
| Token | Hex | Usage |
|-------|-----|-------|
| `forest` | `#1A3C34` | Primary dark, headings, nav |
| `forest-light` | `#2A5C4A` | Hover states, secondary |
| `sage` | `#7D9B8A` | Muted text, tags, borders |
| `sage-light` | `#A8C4B4` | Light accents |
| `copper` | `#C17F3E` | Accent, CTAs, highlights |
| `copper-light` | `#D4943A` | Hover accent |
| `copper-dark` | `#A66A2E` | Pressed accent |
| `ivory` | `#FAFAF5` | Page background |
| `cream` | `#EDE8D5` | Card backgrounds, surfaces, borders |
| `charcoal` | `#2C2C2C` | Body text |
| `charcoal-light` | `#4A4A4A` | Secondary text |

### Dark Mode
| Token | Hex | Usage |
|-------|-----|-------|
| `night-bg` | `#0F1F1B` | Page background |
| `night-surface` | `#162B25` | Card backgrounds |
| `night-surface-alt` | `#1E3830` | Hover surfaces |
| `night-text` | `#E8E4DF` | Primary text |
| `night-text-muted` | `#9CA8A2` | Secondary text |
| `night-border` | `#2A4A3E` | Borders, dividers |

## Typography

### Fonts (Google Fonts)
- **Headings**: Fraunces (variable weight 100-900, optical sizing, softness, wonk axes)
- **Body**: Work Sans (weights 300-700)

### Heading Weights
- `h1`: weight 800
- `h2`: weight 700
- `h3`: weight 700

### Prose Styling (Articles)
Defined in `MicrotrendLayout.astro` using Tailwind `prose` classes from `@tailwindcss/typography`:
- `prose-h2`: text-2xl/3xl, mt-14, mb-6, font-bold
- `prose-h3`: text-xl, mt-10, mb-4, font-semibold, forest-light/sage color
- `prose-p`: charcoal-light/night-text-muted, relaxed leading
- `prose-a`: copper, no underline, underline on hover

## Dark Mode Implementation

- **Toggle mechanism**: class-based (`html.dark`), toggled by `ThemeToggle.astro`
- **Tailwind config**: `@custom-variant dark (&:where(.dark, .dark *));` in `global.css`
- **Persistence**: `localStorage.setItem('theme', 'dark' | 'light')`
- **System default**: falls back to `prefers-color-scheme: dark` if no saved preference
- **Flash prevention**: inline `<script is:inline>` in `BaseLayout.astro` runs before paint
- **Chart updates**: `observeTheme()` in `PlotlyColors.ts` watches for class changes on `<html>`

## Component Conventions

- All Tailwind classes use the custom color tokens (e.g., `text-forest`, `bg-cream`, `dark:bg-night-surface`)
- Never hardcode hex values in components. Use the `@theme` tokens.
- Transitions on theme-switching elements: `transition-colors duration-300`
- Decorative SVG icons: always include `aria-hidden="true"`
- Form inputs: always pair with `<label>` (use `sr-only` class if visually hidden)
