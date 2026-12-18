# Placement in a Next.js app (`next-app`)

How public pages sit next to the console in one Next.js App Router app, or in their own app. Path authority stays with `@fe-next` [placement](../../fe-next/references/placement.md) and the repo binding; this file adds the site-specific rows.

## One app or two

| Signal | Choice |
| ------ | ------ |
| A few public pages (home, pricing, legal) owned by the product team | Same app, separate route group |
| Large marketing site, blog, docs, separate team or CMS, different deploy cadence | Separate app (own `next-app` binding in the monorepo) |
| Docs generated from a docs framework | Separate app or the framework's own site |

Either way, the console and site share tokens (`@fe-tokens`) and the brand, not layouts.

## Route groups

```text
app/
├─ (site)/                 public, signed-out, statically rendered
│  ├─ layout.tsx           site header + footer, no console shell
│  ├─ _components/         site chrome used only by this group
│  ├─ page.tsx             S1 home
│  ├─ pricing/page.tsx     S4
│  ├─ blog/page.tsx        S5
│  ├─ blog/[slug]/page.tsx S6
│  └─ legal/[doc]/page.tsx S9
├─ (console)/              signed-in console (`@fe-ui`, `@fe-next` principles)
├─ not-found.tsx           S9 404 (site styling)
├─ sitemap.ts, robots.ts   `@fe-seo`
└─ layout.tsx              html, body, fonts, providers both groups need
```

- Site and console get different `layout.tsx` files; the root layout holds only what both need (fonts, theme provider, analytics consent).
- Site chrome (header, footer, mobile menu) lives in `app/(site)/_components/`. Pages render screens from content-noun modules: `modules/marketing` (home, feature pages, shared sections), `modules/blog`, `modules/pricing`, `modules/leads`, `modules/legal`. Shared primitives stay in `modules/ui/components/`. Full map, content loaders, and import rules: [site-architecture](site-architecture.md).
- Short copy lives in `messages/<locale>.json` under each module's namespace (`marketing.*`, `pricing.*`; `@fe-i18n`); long-form posts and docs may be MDX in `content/` or a CMS per binding.

## Rendering

| Page | Rendering |
| ---- | --------- |
| S1–S4, S9 | Static (build time). No `cookies()` / `headers()` reads in the site group |
| S5–S6 from files | Static with `generateStaticParams` |
| S5–S6 from a CMS | Static with time-based or on-demand revalidation (webhook from the CMS) |
| S7 docs | Static; search index built at build time |
| S8 forms | Static page + Server Action or route handler for submit |
| Personalised bits (signed-in "Go to console" button) | Small client component or Suspense boundary; never make the whole page dynamic for it |

Check the installed Next version's caching docs (`node_modules/next/dist/docs/`) before choosing cache APIs.

## Client JavaScript

- Sections are Server Components. Client components only for interaction: mobile menu, pricing toggle, accordions (or native `<details>`), forms, video facade.
- No console providers (TanStack Query, studio session) in the site layout.
- Third-party scripts with `next/script` and a strategy (`lazyOnload` for chat, after consent for analytics); CSP per `@fe-security`.

## Locales

The console may keep locale in a cookie, but public pages need the locale in the URL for search engines (`@fe-seo` [international](../../fe-seo/references/international.md)). If the site ships more than one locale, the binding records a locale-prefixed site group (e.g. `app/(site)/[locale]/…`) as the documented exception to the "no `[locale]` segment" rule in `@fe-next` placement.

## Auth boundary

- The site group must not require auth; the proxy (`proxy.ts`) or console layout guards only `(console)` routes.
- "Sign in" links go to the console's auth entry; after login, redirect to the console, with redirect validation per `@fe-security` [redirects-and-navigation](../../fe-security/references/redirects-and-navigation.md).
- Console routes send `noindex` (`@fe-seo`).

## Binding rows

Record in the repo binding ([project-binding-schema](project-binding-schema.md)): site location (route group or app), content source, locale routing for the site, consent manager, analytics, and form backends.
