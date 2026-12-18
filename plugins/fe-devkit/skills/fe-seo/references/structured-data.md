# Structured data (JSON-LD)

Schema.org markup helps search engines understand a page and makes it eligible for some rich results. It is not a ranking boost, and Google says no special markup is needed for its AI features ([ai-search](ai-search.md)). Add it only where it describes visible content.

Source of truth for what Google supports: the [Search Gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) and [Search Central blog](https://developers.google.com/search/blog). Check both before adding a type; support changes.

## Recent changes to know (as of December 2026)

| Change | Effect |
| ------ | ------ |
| FAQ rich results stopped appearing in Google Search (May 2026) | `FAQPage` markup is still valid and harmless but no longer produces a rich result. Do not add it for that purpose |
| HowTo rich results deprecated (2023) | Do not add HowTo for rich results |
| Several types dropped (announced June 2025, removed from Search Console reporting January 2026): Book Actions, Course Info, ClaimReview, Estimated Salary, Learning Video, Special Announcement | Remove or ignore; no visible effect |

## Types worth using on a product site

| Page | Type | Notes |
| ---- | ---- | ----- |
| Home (once) | `Organization` (+ `WebSite`) | `name`, `url`, `logo`, `sameAs` (official profiles). Helps the knowledge panel and site name |
| Deep pages | `BreadcrumbList` | Mirrors the visible breadcrumb |
| S6 article / blog post | `Article` / `BlogPosting` | `headline`, `datePublished`, `dateModified`, `author` (Person with `url`), `image` |
| Product or app page | `SoftwareApplication` (or `Product`) | `offers` with real price and currency; `aggregateRating` only from real, visible reviews |
| Video pages | `VideoObject` | `name`, `description`, `thumbnailUrl`, `uploadDate`, `duration` |
| Events / webinars | `Event` | Real date, location or `VirtualLocation` |
| Docs | Usually `TechArticle` or none; breadcrumbs matter more | |
| Jobs page | `JobPosting` | Only if hiring pages are on the site; keep it in sync with closed roles |

Skip: `FAQPage` and `HowTo` for rich results, self-serving `Review` of your own company, `aggregateRating` without visible reviews.

## Implementation in Next.js

Render a `<script type="application/ld+json">` from the Server Component that owns the page, built from the same data the page renders.

```tsx
// modules/blog/lib/json-ld.ts (Organization builder in modules/marketing/lib)
import type { BlogPosting, WithContext } from 'schema-dts'; // optional typing package

export function articleJsonLd(post: Post): WithContext<BlogPosting> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Person', name: post.author.name, url: post.author.url },
    image: [new URL(`/blog/${post.slug}/opengraph-image`, env.SITE_URL).toString()],
  };
}

// in page.tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(post)).replace(/</g, '\\u003c') }}
/>
```

- Escape `<` (as above) so content cannot close the script tag (XSS; `@fe-security` [xss-and-html](../../fe-security/references/xss-and-html.md)).
- Absolute URLs for `url`, `image`, `logo`.
- One script per entity, or a single `@graph`; `Organization` once (home or root layout), not repeated on every page with different values.
- Typing with `schema-dts` is optional; only add the dependency if the binding allows it.

## Rules

- Markup matches what users see: same title, price, date, author, rating. Mismatches can trigger manual actions.
- No markup for content hidden from users.
- Dates in ISO 8601 with time zone.
- Keep it maintained: prices, closed job posts, and event dates go stale.

## Validate

- [Rich Results Test](https://search.google.com/test/rich-results) for Google eligibility; [Schema Markup Validator](https://validator.schema.org/) for schema.org syntax.
- Search Console enhancement reports after deploy.
- Unit test the builder functions (shape and required fields); E2E check that the script exists and parses ([verification](verification.md)).
