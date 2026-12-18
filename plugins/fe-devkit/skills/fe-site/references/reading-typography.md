# Reading typography

Console type is tuned for dense scanning (`@fe-ui` [visual-foundations](../../fe-ui/references/visual-foundations.md)). Public pages need display sizes for headlines and comfortable settings for long reading. Share the family and tokens with the console where the binding says so; add sizes, do not fork the system.

Sources: [web.dev Learn Design: Typography](https://web.dev/learn/design/typography), [web.dev fluid type with Baseline features](https://web.dev/articles/baseline-in-action-fluid-type), Bringhurst's measure guidance, WCAG 2.2 (1.4.4, 1.4.8, 1.4.12).

## Body text

| Setting | Value |
| ------- | ----- |
| Size | 16px minimum; 17–20px (1.0625–1.25rem) for articles and docs body |
| Line height | 1.5–1.7 for body; tighter (1.1–1.25) for headlines |
| Measure | 45–75 characters per line, ~66 ideal: `max-width: 65ch` on the prose container. Mobile naturally lands at 35–50 |
| Paragraph spacing | ~1em between paragraphs; no first-line indent on the web |
| Alignment | Left (start) aligned; never justified without hyphenation |
| Weight | 400 body, 600–700 emphasis; avoid light weights under 18px |
| Color | Body text at ≥ 4.5:1 contrast; avoid pure black on pure white for long reads (near-black on white is fine) |

Units: `rem` for size, unitless line-height, `ch` for measure, so everything scales with user font settings (WCAG 1.4.4). Text spacing overrides (1.4.12) must not clip content: no fixed heights on text boxes.

## Type scale

Use a modular scale (ratio ~1.2 on mobile, ~1.25–1.333 on desktop) and name steps as tokens.

| Token | Mobile | Desktop | Use |
| ----- | ------ | ------- | --- |
| `display` | 2.25rem | 3.5–4.5rem | Hero headline only |
| `h1` | 2rem | 2.75–3rem | Page title |
| `h2` | 1.5rem | 2–2.25rem | Section heading |
| `h3` | 1.25rem | 1.5rem | Sub-section, card title |
| `lead` | 1.125rem | 1.25–1.375rem | Hero subhead, article intro |
| `body` | 1rem–1.0625rem | 1.0625–1.25rem | Paragraphs |
| `small` | 0.875rem | 0.875rem | Captions, meta, legal |

Never below 0.75rem (12px), and only for non-essential meta.

## Fluid type

Scale headings smoothly between a min and max with `clamp()`, mixing `rem` and `vw` so zoom still works:

```css
--step-display: clamp(2.25rem, 1.5rem + 3.5vw, 4.5rem);
--step-h2:      clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem);
--step-body:    clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
```

- Never `vw` alone for font-size (breaks zoom, WCAG 1.4.4).
- Check that 200% zoom still enlarges text at the max end.
- Generate the steps from the token pipeline (`@fe-tokens`), not by hand per component.

## Headlines

- Tight line-height (1.1–1.2), slight negative letter-spacing at display sizes (−0.01 to −0.03em) if the family needs it.
- `text-wrap: balance` for headings (avoids one-word last lines); `text-wrap: pretty` for body paragraphs where supported.
- Max ~12 words; break lines by meaning on desktop if balance is not enough.
- One `h1` per page; heading levels in order (no skipping for style).

## Long-form structure

- Heading every 3–5 paragraphs; descriptive, not clever.
- Lists for 3+ parallel items; tables for comparisons.
- Inline links underlined (or clearly distinct by more than color) in body text.
- Blockquotes and callouts (Note, Warning) with an icon and a text label, not color alone.
- Code: monospace family, 0.875–0.95em of body, line-height 1.5–1.6, horizontal scroll not wrap, contrast-checked syntax theme in light and dark.
- Numbers in tables: `font-variant-numeric: tabular-nums`.

## Web fonts

| Rule | Detail |
| ---- | ------ |
| Loading | `next/font` (self-hosted at build, no request to the font CDN at runtime, size-adjusted fallback to avoid layout shift) |
| Families | At most 2 families (one may be the system stack); variable fonts preferred over many static weights |
| Subsets | Only the scripts the site ships (`latin`, plus locale needs) |
| Display | `swap` (the `next/font` default) for text; fallback metrics adjusted so CLS stays near zero (`@fe-performance` [optimize-cls](../../fe-performance/references/optimize-cls.md)) |
| Preload | Only the faces used above the fold |
| Licensing | Web license confirmed for self-hosting |
| Locales | Check glyph coverage for every shipped locale (CJK, Vietnamese diacritics, Cyrillic); CJK body may need larger line-height |

## Dark mode for reading

- Off-white text on near-black (not pure white on pure black) to reduce halation.
- Slightly lighter weight or larger line-height may help; re-check contrast for links and code.

## Checklist

- [ ] Prose container ≤ 75ch; body ≥ 16px; line-height ≥ 1.5
- [ ] Scale defined as tokens; headings fluid with `clamp(rem + vw)`
- [ ] One `h1`; heading order valid
- [ ] Fonts via `next/font`, ≤ 2 families, subsets limited
- [ ] Links in body distinguishable without color
- [ ] 200% zoom and text-spacing override do not clip or overlap

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| Full-width paragraphs on desktop | `65ch` prose container |
| Light gray body text | ≥ 4.5:1 contrast |
| `font-size: 4vw` | `clamp(min, rem + vw, max)` |
| Justified text | Left-aligned |
| Five font families and every weight | ≤ 2 families, variable font |
| Google Fonts `<link>` at runtime | `next/font` |
| All-caps paragraphs | Sentence case; caps only for short labels with letter-spacing |
