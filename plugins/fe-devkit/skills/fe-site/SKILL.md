---
name: fe-site
description: >-
  Public website UX for a React / Next.js product: marketing home, landing and
  campaign pages, feature pages, pricing, blog and changelog, docs, signup and
  demo forms, legal and 404. Site page types S1–S9, section patterns (hero,
  proof, feature, comparison, FAQ, CTA band), mobile-first layout, reading
  typography and fluid type, images and video (art direction plus next/image),
  conversion UX (value proposition, CTAs, trust, pricing, form friction,
  consent banners, ethical persuasion). Use for any signed-out page; the
  signed-in console stays in fe-ui. Search and social metadata in fe-seo.
---

# fe-site

**Scope:** signed-out, public pages a visitor reaches from search, a link, or an ad. Job of the site: help a stranger understand the product fast, trust it, and take one next step (sign up, book a demo, read the docs).

**Boundary:** UX, layout, content structure, site code organization, and the Next.js mechanics that shape them (images, fonts, static rendering, content loading). Not the console (`@fe-ui`), not crawl and metadata (`@fe-seo`), not CWV tuning (`@fe-performance`), not brand creation.

**Why a separate skill:** the console optimizes for repeat, trained operators (density, restraint, no hero). A public page optimizes for a first-time visitor scanning on a phone. Do not apply `@fe-ui` density or "no hero" rules to these pages, and do not bring site patterns (heroes, marketing sections, CTA bands) into the console.

**Hard mode, before layout:** (1) one S1–S9 page type, (2) one visitor job and one primary CTA, (3) the traffic source (search, ad, direct, docs link), (4) mobile layout first. State these before sections or components.

## Read by task

| Task | Reference |
| ---- | --------- |
| Page types S1–S9 and their section order | [page-types](references/page-types.md) |
| Hero, proof, feature, comparison, FAQ, CTA band, footer | [section-patterns](references/section-patterns.md) |
| Header, mega menu, footer, breadcrumbs, docs sidebar | [site-navigation](references/site-navigation.md) |
| Mobile-first layout, breakpoints, containers, touch | [mobile-first-layout](references/mobile-first-layout.md) |
| Type scale, fluid type, measure, long-form reading | [reading-typography](references/reading-typography.md) |
| Images, illustration, video, `next/image`, art direction | [images-and-media](references/images-and-media.md) |
| Value proposition, CTAs, trust, pricing, form friction, banners | [conversion-ux](references/conversion-ux.md) |
| Folders, modules, content loaders, CMS blocks, sections, caching, writes, monorepo split | [site-architecture](references/site-architecture.md) |
| Worked module: MDX blog with loader, pages, OG image, JSON-LD, sitemap, tests | [examples/blog-module](references/examples/blog-module.md) |
| Route groups, rendering per page type, locales, auth boundary | [placement-next](references/placement-next.md) |
| Review a site page | [site-review-checklist](references/site-review-checklist.md) |
| Fill the repo binding | [project-binding-schema](references/project-binding-schema.md) |

## Workflow

1. **Brief → page type.** Pick S1–S9 in [page-types](references/page-types.md). Name the visitor, where they came from, and the one action.
2. **Message first.** Write the headline, subhead, and CTA label before layout ([conversion-ux](references/conversion-ux.md)). If the headline does not say what the product does for whom, stop.
3. **Sections.** Order sections from the page-type recipe; each section answers one visitor question ([section-patterns](references/section-patterns.md)).
4. **Mobile layout** at 360px wide, then add columns as space allows ([mobile-first-layout](references/mobile-first-layout.md)).
5. **Type and media.** Type scale and measure ([reading-typography](references/reading-typography.md)); images with explicit sizes and one LCP candidate ([images-and-media](references/images-and-media.md)).
6. **Search and sharing.** Title, description, canonical, social card, structured data: `@fe-seo`.
7. **Speed.** Static render by default; LCP, CLS, INP budgets from `@fe-performance`.
8. **Review** with [site-review-checklist](references/site-review-checklist.md).

## Principles

| # | Principle | Test |
| - | --------- | ---- |
| 1 | **Clarity in five seconds** | A first-time visitor can say what it is, who it is for, and what to do next from the first screen on a phone |
| 2 | **One page, one job** | One primary CTA, repeated; secondary actions look secondary |
| 3 | **Show, then claim** | Real product screenshots, numbers, and named customers over adjectives |
| 4 | **Scannable** | Headings carry the story alone; paragraphs ≤ 4 lines on mobile |
| 5 | **Mobile first** | Designed at 360px; nothing essential hidden behind hover |
| 6 | **Fast by default** | Static, small JS, one preloaded hero image, fonts without layout shift |
| 7 | **Honest persuasion** | No dark patterns, fake urgency, or hidden costs |
| 8 | **Accessible** | WCAG 2.2 AA: contrast, focus, alt text, captions, reduced motion (`@fe-ui` [accessibility-wcag](../fe-ui/references/accessibility-wcag.md)) |

## Agent rules

- State page type, visitor job, traffic source, and primary CTA before any section.
- Copy from the brief or the product owner; do not invent customer names, logos, numbers, testimonials, or awards. Placeholders are marked `TODO` and never shipped.
- Reuse the console's tokens and type family where the binding says so (`@fe-tokens`); a site may add display sizes and a wider color range, not a second token system.
- Pages under the site route group render statically unless the binding says otherwise ([placement-next](references/placement-next.md)).
- Code goes in content-noun modules with one validated loader per content type; sections are server components with plain props ([site-architecture](references/site-architecture.md)).
- Every page has a title, description, canonical, and social image before it ships (`@fe-seo`).
- Copy lives in the message catalog like the console (`@fe-i18n`); long-form content (blog, docs) may live in MDX or a CMS per binding.

## Cross-skill

| Topic | Skill |
| ----- | ----- |
| Signed-in screens, console patterns P1–P8 | `@fe-ui` |
| Titles, canonicals, sitemaps, robots, social cards, JSON-LD, hreflang | `@fe-seo` |
| LCP / CLS / INP budgets and fixes | `@fe-performance` |
| Tokens and theme source | `@fe-tokens`, `@fe-components` |
| Signup and contact forms (implementation) | `@fe-forms` |
| Analytics events, consent gating | `@fe-observability` [consent-and-privacy](../fe-observability/references/consent-and-privacy.md) |
| A/B tests and staged launches | `@fe-flags` |
| Third-party scripts, embeds, CSP | `@fe-security` [third-party-and-embeds](../fe-security/references/third-party-and-embeds.md) |
| Route placement in `next-app` | `@fe-next` [placement](../fe-next/references/placement.md) |

Out of scope: brand identity and logo design, copywriting strategy beyond structure and labels, e-commerce catalogs and checkout, CMS selection, ad campaign setup.

## Quick anti-patterns

| Avoid | See |
| ----- | --- |
| Headline that is a slogan with no product noun | [conversion-ux](references/conversion-ux.md) |
| Three equal-weight CTAs in the hero | [section-patterns](references/section-patterns.md) |
| Carousel / auto-rotating hero | [section-patterns](references/section-patterns.md) |
| Desktop layout squeezed onto mobile | [mobile-first-layout](references/mobile-first-layout.md) |
| Body text lines over ~80 characters | [reading-typography](references/reading-typography.md) |
| Hero image without width/height or not preloaded | [images-and-media](references/images-and-media.md) |
| Stock photos of people pointing at laptops | [images-and-media](references/images-and-media.md) |
| Pricing that hides the price behind "Contact us" for every tier | [conversion-ux](references/conversion-ux.md) |
| Cookie wall or pre-ticked consent | [conversion-ux](references/conversion-ux.md) |
| Console density, sidebars, or data tables on a marketing page | [page-types](references/page-types.md) |
