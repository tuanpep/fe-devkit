# Example: `modules/blog`

A complete site module following [site-architecture](../site-architecture.md): MDX posts in the repo, one validated loader, thin pages, server sections, metadata, social card, JSON-LD, sitemap, tests. Illustrative for Next.js 16 + `@next/mdx` + `next-intl` + Zod 4; check the installed docs before copying APIs.

## Files

```text
content/blog/
├─ shipping-evals.mdx                 one post = one file; slug = file name
└─ agent-tracing.mdx

modules/blog/
├─ lib/
│  ├─ post-schema.ts                  Zod schema for post metadata
│  ├─ posts.ts                        the loader (server-only, cached)
│  ├─ json-ld.ts                      BlogPosting builder
│  ├─ post-schema.test.ts
│  └─ posts.test.ts
└─ components/
   ├─ post-list.tsx                   S5 index screen
   ├─ post-card.tsx                   one item in the list
   └─ post-article.tsx                S6 article screen

app/(site)/blog/
├─ page.tsx                           S5 → <PostList />
└─ [slug]/
   ├─ page.tsx                        S6 → <PostArticle />
   └─ opengraph-image.tsx             social card per post

app/sitemap.ts                        adds listPosts() URLs
messages/en.json                      "blog": { … } namespace
```

Why this is a module (`@fe-next` [slicing](../../../fe-next/references/slicing.md)): a post is its own record type, it has list and detail routes, and it has its own copy namespace.

## Content file

```mdx
{/* content/blog/shipping-evals.mdx */}
export const metadata = {
  title: 'Ship agent changes behind evals',
  summary: 'How we gate every prompt change on a regression suite of real conversations.',
  publishedAt: '2026-11-20',
  updatedAt: '2026-12-02',
  author: { name: 'Lan Pham', url: 'https://acme.dev/authors/lan' },
  tags: ['evals', 'workflow'],
  cover: { src: '/blog/shipping-evals.png', alt: 'Eval run comparing two agent versions', width: 1600, height: 900 },
};

Every prompt change is a code change. …

## Build the suite from real threads

…
```

Metadata is an ES export, so no frontmatter parser is needed; the loader validates it.

## `lib/post-schema.ts`

```ts
import { z } from 'zod/v4';

export const PostMeta = z.object({
  title: z.string().min(1).max(120),
  summary: z.string().min(1).max(200),
  publishedAt: z.iso.date(),
  updatedAt: z.iso.date().optional(),
  author: z.object({ name: z.string(), url: z.url().optional() }),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  cover: z
    .object({ src: z.string(), alt: z.string(), width: z.number().int(), height: z.number().int() })
    .optional(),
});

export type PostMeta = z.infer<typeof PostMeta>;
export type PostSummary = PostMeta & { slug: string };
```

## `lib/posts.ts` (the loader)

The only file that knows posts are MDX files. Pages, metadata, sitemap, and OG image all call it.

```ts
import 'server-only';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { cache } from 'react';
import type { ComponentType } from 'react';
import { PostMeta, type PostSummary } from './post-schema';

const DIR = path.join(process.cwd(), 'content/blog');
const showDrafts = process.env.NODE_ENV !== 'production';

async function load(slug: string) {
  const mod = await import(`@/content/blog/${slug}.mdx`);
  const parsed = PostMeta.safeParse(mod.metadata);
  if (!parsed.success) {
    throw new Error(`content/blog/${slug}.mdx: ${parsed.error.message}`); // fails the build, names the file
  }
  return { slug, meta: parsed.data, Content: mod.default as ComponentType };
}

export const listSlugs = cache(async (): Promise<string[]> => {
  const files = await readdir(DIR);
  return files.filter((f) => f.endsWith('.mdx')).map((f) => f.slice(0, -4));
});

export const listPosts = cache(async (): Promise<PostSummary[]> => {
  const posts = await Promise.all((await listSlugs()).map(load));
  return posts
    .filter((p) => showDrafts || !p.meta.draft)
    .map((p) => ({ slug: p.slug, ...p.meta }))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
});

export const getPost = cache(async (slug: string) => {
  if (!(await listSlugs()).includes(slug)) return null; // never import an arbitrary path
  const post = await load(slug);
  return post.meta.draft && !showDrafts ? null : post;
});
```

## `lib/json-ld.ts`

```ts
import { env } from '@/lib/env';
import type { PostSummary } from './post-schema';

export function blogPostingJsonLd(post: PostSummary) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { '@type': 'Person', name: post.author.name, url: post.author.url },
    image: [new URL(`/blog/${post.slug}/opengraph-image`, env.SITE_URL).toString()],
    mainEntityOfPage: new URL(`/blog/${post.slug}`, env.SITE_URL).toString(),
  };
}

/** Safe for a <script> tag: `<` cannot close it. */
export const toJsonLdHtml = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
```

## `components/post-card.tsx`

Server component, plain props, one link target for the whole card.

```tsx
import Link from 'next/link';
import { getFormatter, getTranslations } from 'next-intl/server';
import type { PostSummary } from '../lib/post-schema';
import classes from './post-card.module.css';

export async function PostCard({ post }: { post: PostSummary }) {
  const t = await getTranslations('blog');
  const format = await getFormatter();
  return (
    <article className={classes.card}>
      <h2 className={classes.title}>
        <Link href={`/blog/${post.slug}`} className={classes.link}>{post.title}</Link>
      </h2>
      <p className={classes.summary}>{post.summary}</p>
      <p className={classes.meta}>
        <time dateTime={post.publishedAt}>{format.dateTime(new Date(post.publishedAt), { dateStyle: 'medium' })}</time>
        {' · '}
        {t('byAuthor', { name: post.author.name })}
      </p>
    </article>
  );
}
```

The `.link::after { content: ''; position: absolute; inset: 0 }` pattern makes the whole card clickable while keeping one link in the accessibility tree.

## `components/post-list.tsx`

```tsx
import { getTranslations } from 'next-intl/server';
import { listPosts } from '../lib/posts';
import { PostCard } from './post-card';
import classes from './post-list.module.css';

export async function PostList() {
  const [t, posts] = await Promise.all([getTranslations('blog'), listPosts()]);
  return (
    <main className={classes.page}>
      <h1>{t('title')}</h1>
      {posts.length === 0 ? (
        <p>{t('empty')}</p>
      ) : (
        <div className={classes.grid}>
          {posts.map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
      )}
    </main>
  );
}
```

Paginate with real URLs (`?page=2`) once the list passes ~20 posts (`@fe-seo` [crawl-and-index](../../../fe-seo/references/crawl-and-index.md)).

## `components/post-article.tsx`

```tsx
import Image from 'next/image';
import type { ComponentType } from 'react';
import { getFormatter } from 'next-intl/server';
import type { PostMeta } from '../lib/post-schema';
import classes from './post-article.module.css';

type Props = { meta: PostMeta; Content: ComponentType; jsonLd: string };

export async function PostArticle({ meta, Content, jsonLd }: Props) {
  const format = await getFormatter();
  const date = (d: string) => format.dateTime(new Date(d), { dateStyle: 'long' });
  return (
    <article className={classes.article}>
      <header className={classes.header}>
        <h1>{meta.title}</h1>
        <p className={classes.lead}>{meta.summary}</p>
        <p className={classes.meta}>
          {meta.author.name} · <time dateTime={meta.publishedAt}>{date(meta.publishedAt)}</time>
          {meta.updatedAt && <> · updated <time dateTime={meta.updatedAt}>{date(meta.updatedAt)}</time></>}
        </p>
      </header>
      {meta.cover && (
        <Image {...meta.cover} sizes="(min-width: 768px) 720px, 100vw" fetchPriority="high" loading="eager" className={classes.cover} />
      )}
      <div className={classes.prose}>
        <Content />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </article>
  );
}
```

`classes.prose` sets `max-width: 65ch` and the reading scale ([reading-typography](../reading-typography.md)). Headings, code blocks, and images inside `<Content />` are mapped in the root `mdx-components.tsx`. The "updated" label belongs in the message catalog too; it is inline here only to keep the example short.

## Pages (thin)

```tsx
// app/(site)/blog/page.tsx
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { PostList } from '@/modules/blog/components/post-list';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('blog');
  return { title: t('title'), description: t('description'), alternates: { canonical: '/blog' } };
}

export default function Page() {
  return <PostList />;
}
```

```tsx
// app/(site)/blog/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PostArticle } from '@/modules/blog/components/post-article';
import { blogPostingJsonLd, toJsonLdHtml } from '@/modules/blog/lib/json-ld';
import { getPost, listPosts } from '@/modules/blog/lib/posts';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false; // unknown slugs → 404

export async function generateStaticParams() {
  return (await listPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const { meta, slug } = post;
  return {
    title: meta.title,
    description: meta.summary,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: 'article',
      publishedTime: meta.publishedAt,
      modifiedTime: meta.updatedAt,
      authors: [meta.author.name],
      tags: meta.tags,
    },
  };
}

export default async function Page({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const jsonLd = toJsonLdHtml(blogPostingJsonLd({ slug: post.slug, ...post.meta }));
  return <PostArticle meta={post.meta} Content={post.Content} jsonLd={jsonLd} />;
}
```

`getPost` is wrapped in `cache`, so `generateMetadata` and the page share one load.

## Social card

```tsx
// app/(site)/blog/[slug]/opengraph-image.tsx
import { ImageResponse } from 'next/og';
import { getPost, listPosts } from '@/modules/blog/lib/posts';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Acme blog post';

export async function generateStaticParams() {
  return (await listPosts()).map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: 72, background: '#0b0d12', color: '#f5f7fa' }}>
      <div style={{ fontSize: 30, opacity: 0.75 }}>Acme · Blog</div>
      <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>{post?.meta.title ?? 'Acme blog'}</div>
    </div>,
    size,
  );
}
```

## Sitemap entry

```ts
// app/sitemap.ts (fragment)
import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';
import { listPosts } from '@/modules/blog/lib/posts';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPosts();
  return [
    { url: `${env.SITE_URL}/blog` },
    ...posts.map((p) => ({ url: `${env.SITE_URL}/blog/${p.slug}`, lastModified: p.updatedAt ?? p.publishedAt })),
  ];
}
```

## Copy

```json
{
  "blog": {
    "title": "Blog",
    "description": "Notes on building, evaluating, and running AI agents.",
    "empty": "No posts yet.",
    "byAuthor": "by {name}"
  }
}
```

Same keys in every shipped locale (`@fe-i18n`). Post bodies are not in the catalog; translated posts would be `content/blog/<locale>/…` with hreflang (`@fe-seo` [international](../../../fe-seo/references/international.md)).

## Tests

```ts
// modules/blog/lib/post-schema.test.ts
import { describe, expect, it } from 'vitest';
import { PostMeta } from './post-schema';

const valid = {
  title: 'Ship agent changes behind evals',
  summary: 'Gate prompt changes on real conversations.',
  publishedAt: '2026-11-20',
  author: { name: 'Lan Pham' },
};

describe('PostMeta', () => {
  it('accepts a minimal post and defaults tags and draft', () => {
    expect(PostMeta.parse(valid)).toMatchObject({ tags: [], draft: false });
  });
  it('rejects a non-ISO date', () => {
    expect(PostMeta.safeParse({ ...valid, publishedAt: '20/11/2026' }).success).toBe(false);
  });
  it('rejects an empty title', () => {
    expect(PostMeta.safeParse({ ...valid, title: '' }).success).toBe(false);
  });
});
```

```ts
// modules/blog/lib/posts.test.ts — runs against the real content folder
import { describe, expect, it, vi } from 'vitest';
vi.mock('server-only', () => ({}));
import { getPost, listPosts } from './posts';

describe('posts loader', () => {
  it('loads every post and sorts newest first', async () => {
    const posts = await listPosts();
    expect(posts.length).toBeGreaterThan(0);
    const dates = posts.map((p) => p.publishedAt);
    expect(dates).toEqual([...dates].sort().reverse());
  });
  it('returns null for an unknown slug instead of importing it', async () => {
    expect(await getPost('../../etc/passwd')).toBeNull();
  });
});
```

E2E: `/blog` and one post at mobile and desktop widths, axe, and the metadata checks in `@fe-seo` [verification](../../../fe-seo/references/verification.md).

## What this example shows

| Rule from site-architecture | Where |
| --------------------------- | ----- |
| One loader per content type | `lib/posts.ts`, used by pages, metadata, OG image, sitemap |
| Validate at the edge | `PostMeta.safeParse` in `load()`, error names the file |
| Thin pages | `app/(site)/blog/**/page.tsx` only await params, 404, render one screen |
| Server sections, plain props | `PostCard`, `PostArticle` take typed data, fetch nothing |
| No client JS unless needed | No `"use client"` anywhere in this module |
| Static by default | `generateStaticParams` + `dynamicParams = false` |
| Safe JSON-LD | `toJsonLdHtml` escapes `<` |
| Module boundary | Nothing imports `modules/blog` except `app/` and `app/sitemap.ts` |
