# Site review checklist

Run before shipping a public page or when auditing one. Score each row Pass / Fix / N/A and list fixes with the reference that owns them. For console screens use `@fe-ui` [design-review-scorecard](../../fe-ui/references/design-review-scorecard.md) instead.

## 1. Message

| # | Check | Ref |
| - | ----- | --- |
| 1.1 | Page type S1–S9 named; one visitor job | [page-types](page-types.md) |
| 1.2 | First mobile screen says what it is, for whom, and the next step | [conversion-ux](conversion-ux.md) |
| 1.3 | Headline contains a product noun; no slogan-only headline | [conversion-ux](conversion-ux.md) |
| 1.4 | Headings alone tell the page's story | [section-patterns](section-patterns.md) |
| 1.5 | S2 headline matches the ad / email that links to it | [page-types](page-types.md) |

## 2. Action

| # | Check | Ref |
| - | ----- | --- |
| 2.1 | One primary CTA, same label everywhere, specific verb | [conversion-ux](conversion-ux.md) |
| 2.2 | CTA visible on the first screen at 360×640 | [mobile-first-layout](mobile-first-layout.md) |
| 2.3 | Forms ask only what the CTA needs; autofill and SSO work | [conversion-ux](conversion-ux.md) |
| 2.4 | After submit, the next step and timing are clear | [page-types](page-types.md) § S8 |

## 3. Trust

| # | Check | Ref |
| - | ----- | --- |
| 3.1 | Every logo, quote, and number is real, permitted, and dated where needed | [section-patterns](section-patterns.md) |
| 3.2 | Prices and limits visible (S4); no hidden costs | [conversion-ux](conversion-ux.md) |
| 3.3 | No dark patterns; consent banner equal Accept/Reject | [conversion-ux](conversion-ux.md) |
| 3.4 | Screenshots match the current product | [images-and-media](images-and-media.md) |

## 4. Layout and reading

| # | Check | Ref |
| - | ----- | --- |
| 4.1 | Works at 320px with no page-level horizontal scroll | [mobile-first-layout](mobile-first-layout.md) |
| 4.2 | Tap targets ≥ 24px, primary ≥ 44px; nothing hover-only | [mobile-first-layout](mobile-first-layout.md) |
| 4.3 | Prose ≤ 75ch, body ≥ 16px, line-height ≥ 1.5 | [reading-typography](reading-typography.md) |
| 4.4 | Fluid headings use `clamp(rem + vw)`; 200% zoom works | [reading-typography](reading-typography.md) |
| 4.5 | Header, mobile menu, breadcrumbs follow site nav rules | [site-navigation](site-navigation.md) |

## 5. Media and speed

| # | Check | Ref |
| - | ----- | --- |
| 5.1 | All images sized, `sizes` set, one LCP image eager/high priority | [images-and-media](images-and-media.md) |
| 5.2 | Alt text by role; video captioned and pausable | [images-and-media](images-and-media.md) |
| 5.3 | Page is statically rendered; client JS only for interaction | [placement-next](placement-next.md) |
| 5.4 | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at p75 mobile | `@fe-performance` [cwv-and-bundle](../../fe-performance/references/cwv-and-bundle.md) |

## 6. Search and sharing

| # | Check | Ref |
| - | ----- | --- |
| 6.1 | Unique title and description; canonical set | `@fe-seo` [metadata](../../fe-seo/references/metadata.md) |
| 6.2 | Social card renders (title, image) | `@fe-seo` [social-cards](../../fe-seo/references/social-cards.md) |
| 6.3 | Indexable pages in sitemap; S2 / thank-you `noindex` as intended | `@fe-seo` [crawl-and-index](../../fe-seo/references/crawl-and-index.md) |
| 6.4 | Structured data valid where used | `@fe-seo` [structured-data](../../fe-seo/references/structured-data.md) |

## 7. Accessibility

| # | Check | Ref |
| - | ----- | --- |
| 7.1 | Skip link, landmarks, one `h1`, heading order | [site-navigation](site-navigation.md) |
| 7.2 | Contrast ≥ 4.5:1 body, ≥ 3:1 large text and UI; text over images readable | `@fe-ui` [color-and-contrast](../../fe-ui/references/color-and-contrast.md) |
| 7.3 | Keyboard: menu, accordions, toggles, forms; visible focus not covered by sticky bars | `@fe-ui` [wcag-22-and-aria-patterns](../../fe-ui/references/wcag-22-and-aria-patterns.md) |
| 7.4 | Reduced motion respected; no autoplay with sound | `@fe-ui` [motion-feedback](../../fe-ui/references/motion-feedback.md) |
| 7.5 | axe clean in E2E for the page | `@fe-testing` [accessibility-testing](../../fe-testing/references/accessibility-testing.md) |

## Verification commands

From the binding: build, E2E (Playwright smoke per page type at mobile and desktop viewports, axe), Lighthouse or equivalent for CWV and SEO, link check. Missing command: report it; do not invent one.
