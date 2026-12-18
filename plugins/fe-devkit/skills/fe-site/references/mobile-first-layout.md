# Mobile-first layout

Most first visits to a public site are on a phone. Design at 360px wide, then add columns as space allows. The console's desktop-first rules (`@fe-ui` [layout-design](../../fe-ui/references/layout-design.md)) do not apply to site pages.

Sources: [web.dev Learn Responsive Design](https://web.dev/learn/design), WCAG 2.2 (1.4.4 Resize text, 1.4.10 Reflow, 2.5.8 Target size).

## Method

1. Write the mobile layout first: one column, content in priority order.
2. Base CSS is the mobile layout. Add `min-width` media or container queries to enhance; avoid `max-width` overrides that undo desktop styles.
3. Let content decide breakpoints: add one where the layout breaks (lines too long, cards too wide), not at device widths.
4. Test at 320, 360, 390, 768, 1024, 1280, 1440+ and at 200% and 400% zoom.

## Breakpoints

Use the binding's tokens (`@fe-tokens`). Typical set, all `min-width`:

| Token | Width | Typical change |
| ----- | ----- | -------------- |
| base | 0 | One column, stacked sections, menu sheet |
| sm | ~640px | Two-column grids for cards and logos |
| md | ~768px | Side-by-side hero, docs sidebar as drawer → visible at lg |
| lg | ~1024px | Full desktop nav, three-column grids, docs sidebar visible |
| xl | ~1280px | Wider container, docs TOC column |

Prefer **container queries** for components that appear in different widths (cards, pricing plans, feature blocks): the component adapts to its slot, not the viewport.

## Containers and grid

| Container | Max width | Use |
| --------- | --------- | --- |
| Prose | ~65–75ch (about 680–760px) | Articles, docs body, legal ([reading-typography](reading-typography.md)) |
| Content | ~1120–1280px | Most sections |
| Wide | ~1440px | Hero visuals, logo strips, full-bleed bands |

- Side padding (gutter): fluid, about 16px at 360px up to 32–48px on desktop, e.g. `padding-inline: clamp(1rem, 4vw, 3rem)`.
- Grids: CSS grid with `repeat(auto-fit, minmax(16rem, 1fr))` for card grids so columns appear when room exists, no breakpoint needed.
- Full-bleed bands extend the background; the content inside stays in the container.

## Fluid space

- Section spacing and large gaps scale with the viewport: `clamp(4rem, 8vw, 8rem)` for section padding.
- Component-internal spacing stays fixed (8/16/24 from the token scale).
- One spacing scale for the site, sharing the base unit with the console.

## Touch and input

| Rule | Detail |
| ---- | ------ |
| Target size | ≥ 24×24 CSS px minimum (WCAG 2.5.8 AA); aim for 44–48px for primary actions and nav rows |
| Spacing between targets | ≥ 8px between adjacent tappable items |
| Hover | Nothing essential behind hover; use `@media (hover: hover)` for hover-only polish |
| Thumb reach | Primary CTA reachable near the bottom on long mobile forms or pricing (sticky bottom CTA is allowed if it does not cover content) |
| Inputs | Correct `type` / `inputmode` / `autocomplete`; font-size ≥ 16px so iOS does not zoom |
| Gestures | Every swipe or drag has a button alternative (WCAG 2.5.7) |

## Viewport and safe areas

- Next.js adds `width=device-width, initial-scale=1`; never disable zoom (`user-scalable=no`, `maximum-scale=1`).
- Use `dvh`/`svh` instead of `100vh` for full-height heroes so mobile browser bars do not cut content; prefer content-height heroes.
- Fixed bars respect `env(safe-area-inset-*)` on notched devices.

## Reflow and zoom

- No horizontal scroll at 320 CSS px (400% zoom), except data tables and code blocks, which scroll inside their own region.
- Text resizes to 200% without loss; use `rem` for type and `ch`/`rem` for measures, not `px` widths.
- Long words and URLs wrap (`overflow-wrap: anywhere` on prose).

## Responsive media

- Images use `sizes` that match the layout at each breakpoint ([images-and-media](images-and-media.md)).
- Art direction (different crop on mobile) with `<picture>` or two images, only one loaded.
- Video and embeds keep their ratio with `aspect-ratio`.

## Tables and code on mobile

| Content | Mobile treatment |
| ------- | ---------------- |
| Pricing comparison | One plan at a time with a selector, or pinned first column + horizontal scroll |
| Spec / data table | Horizontal scroll in a labelled, focusable region (`tabindex="0"`, `role="region"`, `aria-label`) |
| Code block | Horizontal scroll; no wrapping that breaks meaning; copy button |

## Checklist

- [ ] Designed at 360px first; content order makes sense stacked
- [ ] Breakpoints chosen by content; container queries for reusable blocks
- [ ] No page-level horizontal scroll at 320px
- [ ] Primary CTA visible on first mobile screen
- [ ] Tap targets ≥ 24px (primary ≥ 44px) and spaced
- [ ] Nothing essential behind hover or gesture only
- [ ] Zoom not disabled; inputs ≥ 16px

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| Desktop design shrunk with `max-width` overrides | Mobile base + `min-width` enhancement |
| Breakpoints named after devices | Breakpoints where content breaks |
| Hiding sections on mobile because they don't fit | Re-order or simplify; mobile visitors need the same facts |
| `100vh` hero on mobile | Content height or `svh` |
| Tiny text links in a dense footer as the only mobile nav | Menu sheet with large rows |
