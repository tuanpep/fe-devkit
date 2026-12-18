# Section patterns

Building blocks for [page-types](page-types.md). Each section answers one visitor question. Order and count come from the page type, not from what blocks exist.

## Section anatomy

| Part | Rule |
| ---- | ---- |
| Eyebrow (optional) | 1–3 words naming the topic ("Evaluation"). Not a second headline |
| Heading | States the point as a claim or outcome, readable alone |
| Body | ≤ 2 short paragraphs or 3–5 bullets |
| Visual | Product screenshot, diagram, or real photo that proves the heading |
| Action (optional) | One link or button; secondary style unless it is the page CTA |

Vertical rhythm: section padding from the fluid space scale ([mobile-first-layout](mobile-first-layout.md)); about 64px mobile, 96–128px desktop. Background bands alternate only to separate sections, at most two background tones.

## Hero

The visitor decides in seconds whether to stay.

| Element | Rule |
| ------- | ---- |
| Headline | What it is + for whom or the outcome. 4–10 words. Product noun present ([conversion-ux](conversion-ux.md)) |
| Subhead | One sentence of how or why; ≤ 25 words |
| Primary CTA | Verb + object ("Start building", "Book a demo") |
| Secondary | Low-commitment path ("See how it works", "Read docs"); text or outline style |
| Trust line | "Free to start · No credit card" or a short proof under the CTAs |
| Visual | Real product UI or a short loop; it is the LCP element, so preload it ([images-and-media](images-and-media.md)) |

Layout: mobile stacks headline → subhead → CTAs → visual; desktop may split text left, visual right. CTAs visible without scrolling at 360×640.

Avoid: carousels or rotating headlines, video autoplay with sound, full-bleed stock photo with text over it that fails contrast, more than two buttons.

## Proof strip

- 4–8 real customer logos, grayscale or single color, same visual weight; or one strong metric ("Used by 3,000 teams").
- Logos need permission. No logo strip at all beats an invented one.
- Label it ("Trusted by") so it is not decoration.

## Problem → outcome / feature blocks

- Alternating media and text (zigzag) for 2–4 blocks; on mobile always text then media in the same order.
- Each block: outcome heading, 1–2 sentences, optional bullets, screenshot with a caption or callouts.
- Screenshots cropped to the relevant UI, with real-looking data (no lorem), at 2× density.

## Feature grid

- 3–6 items (grid of 2 or 3 columns desktop, 1 on mobile).
- Icon (decorative, `aria-hidden`), short title, one sentence. Link to the S3 page if one exists.
- Same icon style and size throughout; icons do not carry meaning alone.

## How it works

- 3 (at most 4) numbered steps; verb-first titles; one visual per step or one diagram.
- Steps match the actual product flow.

## Testimonial / case study

| Form | Use |
| ---- | --- |
| Single quote | Name, role, company, photo (with permission), the quote with a concrete result |
| Quote grid | 3–6 short quotes; same length; no rotating carousel |
| Case study teaser | Logo, result metric, one line, link to S6 |

Quotes are real and attributed. Mark incentivized reviews as such.

## Comparison table

- Rows are capabilities, columns are plans or alternatives; at most 4 columns on desktop.
- Use text or accessible icons (check with visible text or `aria-label` "Included"); not color alone.
- Group rows under headings; sticky column headers; on mobile, switch to one plan per view with a selector, or a horizontally scrollable table with the first column pinned.
- Competitor comparisons: factual, dated, sourced.

## FAQ

- 5–10 questions that are real objections (price, security, data, setup, migration).
- Accordion with buttons (`aria-expanded`) or plain headings for short lists. Answers in the HTML (not fetched on open) so they are readable and searchable.
- Each answer ≤ 3 short paragraphs with a link to details.
- FAQ markup no longer yields Google rich results (since May 2026), so add it only if the binding wants it ([structured-data](../../fe-seo/references/structured-data.md)).

## Stats band

- 3–4 numbers with units and a label; source or date when the number is a claim.
- No animated count-up ([motion](#motion-on-sections)).

## Integrations / logos grid

- Searchable when > 24 items; each tile links to an integration page or docs.

## CTA band

- Restates the primary CTA near the end of the page with a one-line reason.
- Same label as the hero CTA. One band per page, plus the hero.

## Newsletter / subscribe

- Single email field + button; what they will get and how often; privacy link.
- Inline at the end of articles, not a pop-up on arrival.

## Footer

- Columns: Product, Resources, Company, Legal; contact; social links; language switcher; copyright.
- Mobile: columns collapse into stacked groups (accordion optional).
- Legal links (privacy, terms, cookie settings) always present, including on S2.

## Motion on sections

- Reveal-on-scroll animations are optional, subtle (fade/translate ≤ 16px, ≤ 300ms), run once, and never hide content when JS fails.
- None under `prefers-reduced-motion` (`@fe-ui` [motion-feedback](../../fe-ui/references/motion-feedback.md)).
- No parallax on text, no scroll-jacking, no autoplaying sound.

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| Hero carousel | One message |
| "Learn more" on every block | Specific link text ("See evaluation features") |
| Equal-weight primary buttons side by side | One primary, one secondary |
| Logos of companies that are not customers | No strip, or a metric |
| FAQ that is marketing copy | Real objections |
| Icon-only feature grid with no text | Icon + title + sentence |
| Screenshot with lorem ipsum data | Realistic sample data |
