# Crawl and index

Search engines must be able to fetch, render, and understand each indexable page, and must be kept out of everything else. Google: [Search Essentials](https://developers.google.com/search/docs/essentials), [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

## Index or not

| Page | Index | Why |
| ---- | ----- | --- |
| S1 home, S3 features, S4 pricing, S5 indexes, S6 articles, S7 docs, legal | Yes | Search entry points |
| S2 campaign landings duplicating S3 | No (`noindex`) | Duplicate; traffic comes from ads |
| S8 thank-you, confirmation, unsubscribe | No | No search value |
| Internal search results, filter combinations with no unique content | No | Infinite, thin |
| Console, auth, account, API routes | No | Private; also behind auth |
| Preview and staging deployments | No | Auth + `noindex` header |

`noindex` must be crawlable to work: do not also block the URL in robots.txt.

## `robots.ts`

```ts
// app/robots.ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const isProd = env.VERCEL_ENV === 'production'; // or the binding's env flag
  return isProd
    ? { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/app/'] }], sitemap: `${env.SITE_URL}/sitemap.xml` }
    : { rules: [{ userAgent: '*', disallow: '/' }] };
}
```

- robots.txt controls crawling, not indexing. A disallowed URL can still be indexed from links; use `noindex` (and auth) for private pages.
- Disallow only what wastes crawl (API, console paths, infinite filters). Never disallow CSS, JS, or images the pages need to render.
- AI crawler rules: [ai-search](ai-search.md) § Controls.

## `sitemap.ts`

```ts
// app/sitemap.ts
import type { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPosts();             // same source as the pages
  return [
    { url: `${env.SITE_URL}/`, lastModified: new Date(site.updatedAt) },
    { url: `${env.SITE_URL}/pricing` },
    ...posts.map((p) => ({ url: `${env.SITE_URL}/blog/${p.slug}`, lastModified: new Date(p.updatedAt) })),
  ];
}
```

- Only canonical, indexable, 200-status URLs. No redirects, no `noindex` pages, no parameters.
- `lastModified` only when it reflects real content changes; Google ignores `priority` and `changefreq`.
- Over 50,000 URLs or 50MB: split with `generateSitemaps()` (the `id` argument is a Promise in current Next.js; check the installed docs).
- Localized sites: include `alternates.languages` per entry or rely on page-level hreflang ([international](international.md)).
- Submit the sitemap in Search Console and reference it from robots.txt.

## Status codes and redirects

| Case | Do |
| ---- | -- |
| Missing content | `notFound()` → 404 with the site 404 page (`@fe-site` S9) |
| Removed permanently, no replacement | 404 or 410 |
| Moved permanently | `permanentRedirect()` in the page, or `redirects()` in `next.config` (308) |
| Temporary | `redirect()` (307) only for real temporary moves |
| Large redirect maps (migrations) | `next.config` redirects or proxy lookup from a data file; no chains (A→B→C), update internal links to the final URL |
| Errors | 5xx only for real server errors; a long outage should return 503 |

Avoid soft 404s (200 with "not found" text) and redirecting all missing pages to the home page.

## URL hygiene

- One URL per page: choose trailing slash or not (`trailingSlash` in config) and www or apex; redirect the others.
- Lowercase, hyphenated, readable paths; no session IDs or tracking parameters in internal links.
- Tracking parameters (`utm_*`) are fine on inbound links; the canonical strips them.
- Filtered and sorted list views: canonical to the unfiltered list unless a filter page has unique, intended search value (then give it a clean path).

## Pagination

- Each page has its own URL (`/blog?page=2` or `/blog/page/2`), a self canonical, and plain `<a href>` links to next/previous pages.
- "Load more" or infinite scroll also updates the URL and has crawlable page links as a fallback.
- `rel="next"/"prev"` is not used by Google; harmless but optional.

## Rendering for crawlers

- Indexable content and links are in the server HTML (Server Components, static generation). Verify with "View source", not DevTools.
- Links are `<a href>` (Next `Link`), not click handlers on divs.
- Content behind tabs or accordions is fine if it is in the HTML on load.
- Lazy-loaded images use real `src`/`srcset` in HTML (`next/image` does).
- Do not serve different content to bots than to users (cloaking).

## Internal linking

- Every indexable page is linked from at least one other indexable page (not only the sitemap).
- Descriptive anchor text ("evaluation features"), not "click here".
- Breadcrumbs on deep pages (`@fe-site` [site-navigation](../../fe-site/references/site-navigation.md)).
- Related posts and docs prev/next spread links naturally.

## Images and video for search

- Descriptive file names and alt text (`@fe-site` [images-and-media](../../fe-site/references/images-and-media.md)).
- Important images in HTML `<img>`, not CSS backgrounds.
- Video pages: a page per important video with a title, description, and thumbnail; VideoObject markup if video results matter.

## Checklist

- [ ] Index / noindex decided per page type
- [ ] robots.ts blocks everything outside production; production allows site assets
- [ ] sitemap.ts lists only canonical 200 URLs from the content source
- [ ] 404s return 404; moves are 308 without chains
- [ ] One host, one trailing-slash form
- [ ] Indexable content and links in server HTML
