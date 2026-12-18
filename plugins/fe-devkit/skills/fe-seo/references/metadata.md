# Metadata

Next.js App Router Metadata API: export `metadata` (static) or `generateMetadata` (data-dependent) from `layout.tsx` or `page.tsx`. Server Components only. Check the installed version's docs (`node_modules/next/dist/docs/01-app/…/metadata-and-og-images.md`, `generate-metadata.md`) before relying on a field.

## Root layout

```tsx
// app/layout.tsx (or app/(site)/layout.tsx)
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(env.SITE_URL),        // one place; relative URLs elsewhere
  title: { default: 'Acme', template: '%s · Acme' },
  description: 'Build, test, and ship AI agents your team can trust.',
  applicationName: 'Acme',
  openGraph: { type: 'website', siteName: 'Acme', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};
```

- `metadataBase` comes from the site URL env var (production domain in production, preview URL in previews). Without it, relative OG and canonical URLs fail or resolve wrongly.
- Next.js always adds `charset` and `viewport` tags; do not add them by hand, and do not disable zoom via `viewport` export.

## Page metadata

```tsx
// app/(site)/blog/[slug]/page.tsx
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);            // same cached function the page uses
  if (!post) return {};                        // page calls notFound()
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: 'article', publishedTime: post.publishedAt, modifiedTime: post.updatedAt, authors: [post.author.name] },
  };
}
```

- `params` and `searchParams` are Promises in current Next.js; await them.
- Wrap data access in `React.cache` (or the framework cache the repo uses) so `generateMetadata` and the page share one fetch.
- Metadata merges from root to leaf; nested objects (`openGraph`) are replaced, not deep-merged. Spread shared OG fields from a helper when a page overrides `openGraph`.

## Field rules

| Field | Rule |
| ----- | ---- |
| `title` | Unique per page; the page's topic first, brand last via template; ~50–60 characters before truncation. Home may use `title.absolute` |
| `description` | Unique; 1–2 sentences, ~120–160 characters, says what the page offers; not a keyword list. Search engines may rewrite it |
| `alternates.canonical` | Self-referencing on every indexable page; strips tracking params; points to the preferred URL when content is duplicated (e.g. paginated or filtered views of the same list point to themselves, not page 1) |
| `alternates.languages` | One entry per translated version plus `x-default` ([international](international.md)) |
| `robots` | Default index/follow. `{ index: false }` for S2 duplicates, thank-you pages, internal search results, previews |
| `openGraph` / `twitter` | See [social-cards](social-cards.md) |
| `icons` | Prefer file conventions (`app/icon.png`, `app/apple-icon.png`, `favicon.ico`) over the field |
| `manifest` | `app/manifest.ts` only if the site is installable |
| `verification` | Search Console / Bing tokens, if the binding uses meta verification |
| `keywords` | Ignored by Google; omit |

## Title and heading alignment

- The `h1` and the title share the topic; they need not be identical (title can be shorter or include the brand).
- One `h1` per page (`@fe-site` [reading-typography](../../fe-site/references/reading-typography.md)).

## Streaming metadata

For dynamically rendered pages, Next.js can stream metadata after the initial HTML so `generateMetadata` does not block rendering. Streaming is disabled for known bots and crawlers, which receive metadata in `<head>`; the list is configurable via `htmlLimitedBots` in `next.config`. Static pages are unaffected. If a crawler you care about is missing from the default list, add it there rather than making pages dynamic.

## Console and non-public routes

```tsx
// app/(console)/layout.tsx
export const metadata: Metadata = { robots: { index: false, follow: false } };
```

Also send `X-Robots-Tag: noindex` for API routes and files (PDF exports) that must not be indexed, via `headers()` in `next.config` or the route handler.

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| Hard-coded absolute URLs per page | `metadataBase` + relative paths |
| Same description on every page | Page-specific description or none (let search engines pick) |
| Canonical to page 1 from page 2+ | Self canonical on each paginated page |
| `generateMetadata` fetching separately from the page | Shared cached loader |
| Metadata in client components or `next/head` | Metadata API in Server Components |
| Brand first in every title | Topic first, brand in template |
