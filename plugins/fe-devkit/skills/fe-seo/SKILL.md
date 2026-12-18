---
name: fe-seo
description: >-
  Search and sharing for public pages in a Next.js App Router app: Metadata API
  (title, description, canonical, metadataBase, robots), generateMetadata and
  streaming metadata for bots, sitemap.ts, robots.ts, status codes and
  redirects, noindex for the console, Open Graph and Twitter cards with
  opengraph-image and ImageResponse, JSON-LD structured data (Organization,
  BreadcrumbList, Article, SoftwareApplication, Product), hreflang and locale
  URLs, AI search features (Google AI Overviews guidance, llms.txt), and SEO
  verification (Search Console, Rich Results Test, Playwright meta checks). Use
  when adding or auditing any indexable page; page UX lives in fe-site.
---

# fe-seo

**Scope:** making public pages discoverable, correctly indexed, and well presented when shared. Implementation through Next.js file conventions and the Metadata API. Read the installed version's docs first: `node_modules/next/dist/docs/` (metadata and OG images, `generateMetadata`, file conventions).

**Boundary:** technical SEO and sharing metadata. Page structure and copy: `@fe-site`. Speed (a ranking input): `@fe-performance`. Locale content: `@fe-i18n`. Not keyword research, link building, or paid search.

**Principle:** search engines and AI search features rank on the same basics: useful, original content in crawlable HTML, a clear structure, fast pages. Tricks, special files, and markup for its own sake do not help ([ai-search](references/ai-search.md)).

## Read by task

| Task | Reference |
| ---- | --------- |
| Title, description, canonical, robots meta, `metadataBase`, templates | [metadata](references/metadata.md) |
| `sitemap.ts`, `robots.ts`, status codes, redirects, pagination, noindex, rendering | [crawl-and-index](references/crawl-and-index.md) |
| Open Graph / Twitter cards, `opengraph-image.tsx`, `ImageResponse` | [social-cards](references/social-cards.md) |
| JSON-LD: which types, where, how to validate | [structured-data](references/structured-data.md) |
| Locale URLs, `hreflang`, `alternates.languages`, next-intl | [international](references/international.md) |
| AI Overviews / AI Mode, llms.txt, AI crawler controls | [ai-search](references/ai-search.md) |
| Tests and launch checks | [verification](references/verification.md) |
| Fill the repo binding | [project-binding-schema](references/project-binding-schema.md) |

## Workflow for a new public page

1. Confirm the page should be indexed (S1, S3–S7 usually yes; S2 campaign duplicates, S8 thank-you, console: no). [crawl-and-index](references/crawl-and-index.md).
2. One search intent per page; the URL, `h1`, and title name it.
3. Metadata: unique title (template from the root layout), description, canonical ([metadata](references/metadata.md)).
4. Social card: page-level `opengraph-image` or the section default ([social-cards](references/social-cards.md)).
5. Structured data only for types that describe the page ([structured-data](references/structured-data.md)).
6. Add it to the sitemap (automatic if the sitemap reads the same content source).
7. Locales: alternates for every translated version ([international](references/international.md)).
8. Verify: meta present in the server HTML, status 200, canonical correct, card renders ([verification](references/verification.md)).

## Agent rules

- Every indexable page exports `metadata` or `generateMetadata` with a unique `title` and `description` and an `alternates.canonical`.
- Set `metadataBase` once in the root layout from the site URL env var; use relative URLs elsewhere.
- Metadata reads data through the same cached function as the page (no double fetch).
- Content that must be indexed is in the server-rendered HTML; never only after a client fetch or interaction.
- Console routes, previews, and staging are `noindex` (header or meta), and staging is also behind auth.
- Real HTTP status codes: 404 via `notFound()`, permanent moves via `permanentRedirect()` or `redirects` in config.
- Do not add FAQ, HowTo, or "AI" markup or files expecting search features from them ([structured-data](references/structured-data.md), [ai-search](references/ai-search.md)).
- Do not invent ratings, reviews, prices, or authors in structured data; it must match visible content.

## Cross-skill

| Topic | Skill |
| ----- | ----- |
| Page types, headings, copy, images | `@fe-site` |
| LCP, INP, CLS | `@fe-performance` |
| Translated content, locale detection | `@fe-i18n` |
| Redirect safety, headers, CSP | `@fe-security` |
| Placement of `sitemap.ts`, `robots.ts`, route groups | `@fe-next` [placement](../fe-next/references/placement.md), `@fe-site` [placement-next](../fe-site/references/placement-next.md) |
| E2E checks | `@fe-testing` |

Out of scope: keyword research, content strategy, link building, Search Console account administration, paid search, non-Next frameworks.

## Quick anti-patterns

| Avoid | Do instead |
| ----- | ---------- |
| Same title on every page | Title template + page title |
| Canonical pointing to the home page from every page | Self-referencing canonical per page |
| `noindex` on a page that is also blocked in robots.txt | Allow crawling so the `noindex` is seen |
| Soft 404 (200 with "not found") | `notFound()` → 404 |
| Client-only rendering of indexable content | Server Components / static HTML |
| Locale only in a cookie on public pages | Locale in the URL + hreflang |
| JSON-LD that disagrees with visible content | Markup mirrors the page |
| Staging indexed | Auth + `noindex` |
