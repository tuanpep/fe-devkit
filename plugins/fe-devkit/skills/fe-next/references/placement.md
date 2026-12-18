# Placement (authority for `next-app`)

Product shape: [principles](principles.md). If another kit doc disagrees on a path in this console, this file wins. Repo binding still overrides this file.

## Decision tree

```text
New code?
├─ URL, layout, loading, error, not-found → app/
├─ User-visible copy → messages/<locale>.json (every shipped locale)
├─ Catalog screen (list, form, settings) → modules/<feature>/components/  ("use client" on that screen)
├─ Studio workspace → modules/<feature>/components/  (one client island; [principles](principles.md))
├─ Public site page or section → app/(site)/ + content-noun module (`@fe-site` [site-architecture](../../fe-site/references/site-architecture.md))
├─ Site-only chrome (header, footer) → app/(site)/_components/
├─ Pure rules, parsers, schemas, fixtures → modules/<feature>/lib/
├─ Server mutation for that feature → modules/<feature>/actions.ts
├─ Shared UI with plain props only → modules/ui/components/
├─ Feature-agnostic helpers (i18n, query client, env) → lib/
├─ Colocated unit test → *.test.ts(x) beside the source
├─ Lib-only unit test with no component → __tests__/
├─ Browser flow → e2e/*.spec.ts
└─ Render wrapper → test-utils/
```

Pick the innermost folder that does not import outward.

## Import matrix

```text
app/        → modules/*, lib/*
feature     → own lib, modules/ui, lib/*     (not another feature)
modules/ui  → lib/*                          (not features, not app/)
lib/        → not modules/*, not app/
site module ↔ console module: never      (share through modules/ui and lib/)
```

Inside a feature, use relative imports. Across `app/`, `modules/`, and `lib/`, use the repo alias (`@/` unless binding says otherwise).

Do not add `index.ts` barrels under `modules/` unless that folder already has one.

## Never add

`src/`, `pages/` (Pages Router), `packages/`, `common/`, `shared/`, root `components/`, root `hooks/`, root `actions/`, `middleware.ts` on Next.js 16+ (use root `proxy.ts` only when the app needs request interception), a `[locale]` segment when binding uses a locale cookie (exception: a public site group that ships several locales, see `@fe-site` [placement-next](../../fe-site/references/placement-next.md#locales)), a second HTTP client, a second `QueryClient`, or an app-wide store (Redux, Zustand). A feature-local editor session is allowed only as [principles](principles.md) describes.

Feature folders are kebab-case and name the product capability (`modules/profile/`), not the URL word when they differ. Dynamic segments name the id (`[projectId]`, `[profileId]`).

## Reject

| Pattern | Fix |
| --- | --- |
| Domain logic or forms in `app/**/page.tsx` | Thin page + `modules/<feature>/components/` screen |
| Studio UI under `app/(console)/agents/[agentId]/_components` when runs or evals also render it | `modules/agents/components/` |
| Layout as the only auth check | Page, action, and route each check |
| Feature imports another feature | Share a type or helper from `lib/`, or compose in `app/` |
| Same write in an action and a route handler | One write door ([data](data.md)) |
| Feature types in `modules/ui` props | Keep that UI in the feature |
| One widget promoted to its own module | Colocate it in the parent feature |
| `modules/*/hooks/` or `services/` trees | `lib/*.ts` or a file beside the component |
| Nested `modules/*/lib/*/` directories | Flat files in `lib/` until binding says otherwise |
