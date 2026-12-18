# Site code architecture

How public-site code is organized in a `next-app` repo: folders, content layer, section components, data flow, caching, writes, and how it lives next to the console. Paths follow `@fe-next` [placement](../../fe-next/references/placement.md) and [principles](../../fe-next/references/principles.md); this file adds the site rules. Rendering choices per page type: [placement-next](placement-next.md).

## Principles

| # | Rule | Why |
| - | ---- | --- |
| 1 | **Routes are addresses, modules are content nouns** | Same rule as the console: `app/(site)/` holds pages; capabilities live in `modules/` |
| 2 | **One loader per content type** | Page, `generateMetadata`, `sitemap.ts`, OG image, and RSS read the same cached function, so they never disagree |
| 3 | **Content is validated at the edge of the app** | Frontmatter and CMS payloads parse through Zod once; components receive typed props |
| 4 | **Sections are server components with plain props** | No fetching, no global state inside a section; easy to reuse, test, and render from a CMS |
| 5 | **Client code only at interaction leaves** | Menu, pricing toggle, form, video facade; the page stays static HTML |
| 6 | **Site and console do not import each other** | They share `modules/ui`, `lib/`, and tokens only |
| 7 | **One write door per form** | Server Action with Zod, bot check, rate limit, then the server-only CRM or email adapter |

## Folder map

```text
app/
├─ layout.tsx                       root: html, fonts, theme provider, consent provider
├─ (site)/
│  ├─ layout.tsx                    site shell (header, footer); no console providers
│  ├─ _components/                  chrome only this group uses: site-header, site-footer, mobile-menu
│  ├─ page.tsx                      S1 → modules/marketing
│  ├─ pricing/page.tsx              S4 → modules/pricing
│  ├─ blog/page.tsx                 S5 → modules/blog
│  ├─ blog/[slug]/page.tsx          S6 → modules/blog
│  ├─ blog/[slug]/opengraph-image.tsx
│  ├─ signup/page.tsx               S8 → modules/leads (or console auth)
│  └─ legal/[doc]/page.tsx          S9 → modules/legal
├─ (console)/ …                     `@fe-next` principles
├─ api/revalidate/route.ts          CMS webhook (only with a CMS)
├─ sitemap.ts · robots.ts           read the content loaders (`@fe-seo`)
└─ not-found.tsx

modules/
├─ marketing/                       home and feature pages, shared sections
│  ├─ components/sections/          hero-section.tsx, logo-strip.tsx, feature-grid.tsx, faq-section.tsx, cta-band.tsx
│  ├─ components/                   page compositions: home-page.tsx, feature-page.tsx
│  └─ lib/                          section schemas, site-routes.ts (nav + sitemap registry)
├─ blog/                            posts: record type, list, detail → a real module
│  ├─ components/                   post-list.tsx, post-card.tsx, post-article.tsx
│  └─ lib/                          post-schema.ts, posts.ts (loader), reading-time.ts
├─ pricing/                         plans, comparison table, billing toggle
│  ├─ components/                   pricing-page.tsx, plan-card.tsx, billing-toggle.tsx ("use client")
│  └─ lib/plans.ts                  plan data (single source, shared with console billing if it exists)
├─ leads/                           demo / contact / newsletter forms
│  ├─ components/demo-form.tsx      "use client"
│  ├─ lib/schema.ts
│  └─ actions.ts                    the write door
├─ legal/                           legal docs loader and layout
└─ ui/components/                   primitives shared with the console (plain props)

content/                            MDX or JSON when content lives in the repo
├─ blog/*.mdx
└─ legal/*.mdx
mdx-components.tsx                  required at the root by @next/mdx (only when MDX is used)
```

Module test from `@fe-next` [slicing](../../fe-next/references/slicing.md): `blog`, `pricing`, `leads`, `docs` usually qualify (own record type or workflow, own routes, own copy namespace). Home and feature pages share `marketing`. Do not create `modules/site/` as a catch-all, and do not create a module per page.

Site chrome (header, footer, mobile menu) goes in `app/(site)/_components/` because only the site group renders it ([principles](../../fe-next/references/principles.md) §1 allows private folders for single-segment chrome). Move it to `modules/ui` only if the console renders it too.

Worked example of one module end to end: [examples/blog-module](examples/blog-module.md).

## Import matrix (additions)

```text
app/(site)/*        → modules/{marketing,blog,pricing,leads,legal,docs}, modules/ui, lib
site modules        → own lib, modules/ui, lib             (not console modules, not each other)
console modules     → never site modules
modules/marketing   → may compose other site modules' exported components only through the page in app/
sitemap.ts, robots  → site module loaders (lib/*) only
```

A page may combine modules (pricing page showing a `leads` form); modules do not import each other.

## Content layer

Every content type gets one loader in its module's `lib/`. The loader hides the source (files, CMS, API), validates, and caches.

```ts
// modules/blog/lib/post-schema.ts
import { z } from 'zod/v4';
export const PostMeta = z.object({
  title: z.string().min(1).max(120),
  summary: z.string().max(200),
  publishedAt: z.iso.date(),
  updatedAt: z.iso.date().optional(),
  author: z.string(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});
export type PostMeta = z.infer<typeof PostMeta>;

// modules/blog/lib/posts.ts
import 'server-only';
import { cache } from 'react';
export const listPosts = cache(async (): Promise<Post[]> => { /* read source, PostMeta.parse, drop drafts in production, sort */ });
export const getPost = cache(async (slug: string): Promise<Post | null> => { /* … */ });
```

| Rule | Detail |
| ---- | ------ |
| Validate | Parse every item; a broken frontmatter fails the build with the file name, not a blank page |
| Cache | `React.cache` per request; framework cache (`"use cache"` + `cacheTag`, or the repo's equivalent) across requests after reading the installed Next docs |
| Consumers | Page, `generateMetadata`, `generateStaticParams`, `sitemap.ts`, `opengraph-image`, RSS route: all call the loader |
| Drafts | Excluded in production builds; visible in preview / Draft Mode |
| Derived fields | Reading time, excerpt, TOC computed in the loader, not in components |
| Copy vs content | Short UI copy (buttons, section headings) in `messages/<locale>.json` (`@fe-i18n`); long-form content in MDX or the CMS |

### Source options

| Source | When | Notes |
| ------ | ---- | ----- |
| Message catalog only | A few marketing pages with short copy | Simplest; sections read `getTranslations('marketing.home')` |
| MDX in `content/` | Blog, docs, legal written by engineers or via Git | `@next/mdx` or a content-collection tool per binding; `mdx-components.tsx` maps headings, code, images to site components |
| Headless CMS | Marketing team edits without deploys | Adapter in `modules/<noun>/lib/cms.ts` (server-only); webhook revalidation; Draft Mode preview |

Only one source per content type. Switching sources changes the loader, not the components.

## CMS-driven pages (block model)

When editors compose pages from sections:

```ts
// modules/marketing/lib/blocks.ts
export const Block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('hero'), headline: z.string(), subhead: z.string(), cta: Cta }),
  z.object({ type: z.literal('logoStrip'), logos: z.array(Logo).max(8) }),
  z.object({ type: z.literal('faq'), items: z.array(FaqItem).min(1) }),
  // …
]);

// modules/marketing/components/block-renderer.tsx (server component)
export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    switch (b.type) {
      case 'hero': return <HeroSection key={i} {...b} />;
      case 'logoStrip': return <LogoStrip key={i} {...b} />;
      case 'faq': return <FaqSection key={i} {...b} />;
      default: return assertNever(b);
    }
  });
}
```

- The CMS schema and the Zod union evolve together; unknown block types fail validation in preview, and are skipped with a logged error in production.
- Map CMS fields to section props in the adapter, so sections never see CMS-specific shapes (rich text → a portable format rendered by one component).
- Editors choose blocks, not layout details: no free color pickers or pixel spacing fields; variants are enums from the section API.

## Section components

| Rule | Detail |
| ---- | ------ |
| Server by default | No `"use client"` on a section; interactive bits are small client children |
| Props | Plain, serializable, typed from the content schema; text, images (`src`, `alt`, `width`, `height`), CTA (`label`, `href`) |
| No fetching | Sections render what the page passes; the page or loader fetches |
| Variants | A `variant` enum (`'split' | 'centered'`), not boolean piles (`@fe-components` [component-api](../../fe-components/references/component-api.md)) |
| Layout ownership | The section owns its inner layout and vertical padding; the page only orders sections |
| Tokens | Colors, spacing, type steps from tokens (`@fe-tokens`); no literals |
| Heading level | Prop or context so a section can be `h2` on one page and `h3` inside another |
| Naming | `kebab-case` files, `PascalCase` components ending in `Section` for page-level blocks (`@fe-naming`) |
| Docs | Each section has a story or fixture with realistic content and a long-text variant (`@fe-testing` visual regression where bound) |

## Page composition

```tsx
// app/(site)/page.tsx (server)
import { HomePage } from '@/modules/marketing/components/home-page';
export { generateMetadata } from '@/modules/marketing/lib/home-metadata';
export default function Page() {
  return <HomePage />;
}
```

The page stays thin: params, `notFound()`, metadata export, one screen component. The module's page component orders sections and passes content.

## Shared data with the product

| Data | Single source |
| ---- | ------------- |
| Plans and prices | `modules/pricing/lib/plans.ts` or the billing API; the console billing screen reads the same source |
| Feature names and limits | One config both pricing and console plan gates read |
| Integrations list | Catalog the console uses, exposed read-only to the site loader |
| Status, changelog | One feed, rendered by the site and linked from the console |

Never copy product facts into marketing copy files where they can drift.

## Writes (forms)

```text
client form (modules/leads/components) → Server Action (modules/leads/actions.ts)
  → Zod parse → bot check (honeypot / managed challenge) → rate limit by IP
  → server-only adapter (lib/crm.ts, lib/email.ts) → typed result { ok } | { fieldErrors }
```

- Same rules as the console write door (`@fe-next` [data](../../fe-next/references/data.md#write-door), `@fe-forms`).
- Adapters are `server-only`; API keys never reach client props (`@fe-security` [secrets-and-config](../../fe-security/references/secrets-and-config.md)).
- Signup usually belongs to the console auth flow; the site links to it instead of duplicating it.
- Emit analytics events after consent (`@fe-observability`).

## Caching and revalidation

| Source | Strategy |
| ------ | -------- |
| Files in the repo | Static at build; `generateStaticParams` from the loader; unknown slugs 404 (`dynamicParams = false`) |
| CMS | Static with tag-based revalidation: loader tags data by content type and id; `app/api/revalidate/route.ts` verifies the webhook secret and revalidates those tags |
| Product data (plans, status) | Cached with a short revalidate or tag; never per-request on a marketing page |
| Preview | Draft Mode enabled by a signed preview route; draft content bypasses the cache only in that session |

Confirm the cache API names (`"use cache"`, `cacheTag`, `revalidateTag`, `updateTag`, `refresh`) against the installed Next docs ([runtime](../../fe-next/references/runtime.md)).

## Separate app in a monorepo

When the site is its own app (see [placement-next](placement-next.md) § One app or two):

```text
apps/
├─ console/      next-app binding (console)
├─ site/         next-app binding (site): same folder rules as above, without (console)
└─ docs/         docs framework or next-app
packages/
├─ tokens/       generated design tokens (`@fe-tokens`)
├─ ui/           primitives with plain props, used by both apps
└─ config/       shared TS / lint config
```

- Each app has its own `.cursor/skills/project-binding.md`.
- Shared packages hold tokens, primitives, and config only; no product modules and no marketing sections unless both apps render them.
- Adding `packages/` is an architecture change: record it in the binding and an ADR (`@fe-architecture` [decision-records](../../fe-architecture/references/decision-records.md)).
- Cross-app links use absolute URLs from env (`CONSOLE_URL`, `SITE_URL`).

## Testing

| Level | What |
| ----- | ---- |
| Unit | Content schemas (valid and invalid fixtures), loaders (sorting, drafts), block renderer exhaustiveness, plan math |
| Component | Sections render with long text, missing optional fields, RTL; interactive leaves (toggle, menu, form) |
| E2E | Smoke per page type at mobile and desktop; form submit happy path with the adapter mocked; axe; SEO checks (`@fe-seo` [verification](../../fe-seo/references/verification.md)) |
| Build | Content validation fails the build on bad frontmatter |

## Reject

| Pattern | Fix |
| ------- | --- |
| `modules/site/` holding every page, section, and form | Content-noun modules (`marketing`, `blog`, `pricing`, `leads`) |
| Sections that fetch their own data | Loader in the page or module page component |
| Page and `sitemap.ts` reading content differently | One loader |
| CMS response shapes passed straight into components | Adapter + Zod → section props |
| `"use client"` on a section or page for one toggle | Client leaf component |
| Prices typed into marketing copy | Plans single source |
| Console providers (Query, studio session) in the site layout | Root layout holds only shared providers |
| Site module importing a console module | Share through `modules/ui` or `lib/` |
| Second root layout for the site | One root layout, `(site)` group layout |
