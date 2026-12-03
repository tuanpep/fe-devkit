# Data and state

[placement](placement.md). One primary source per screen. Do not copy the same record list into Query, context, and component state.

| Need | Use |
| --- | --- |
| Route params, cookies, headers | Async server child under Suspense in the page |
| List filters, sort, page, tab | URL state. `nuqs` parsers in `modules/<feature>/lib/search-params.ts` when `nuqs` is installed; otherwise `@fe-url-state` |
| Read after hydration | TanStack Query. `queryFn` calls the repo's one fetch helper or a route URL |
| Persisted mutation | [Write door](#write-door) |

## Write door

One path per mutation.

| Use | When |
| --- | --- |
| `modules/<feature>/actions.ts` | Form submit, revalidate, mutations started from a screen |
| `app/api/**/route.ts` | Webhooks, downloads, non-React clients, an explicit HTTP API |

Both parse with the same Zod schema, check auth, then perform I/O.

## TanStack Query

`lib/query/get-query-client.ts` and `app/providers.tsx`: one browser singleton, a new client per server request. Do not create a second `QueryClient`. Do not use a Server Action as `queryFn`. Add `HydrationBoundary` only when the page prefetches.

## Allowed client state

| Store | For |
| --- | --- |
| URL (`nuqs` or the binding adapter) | Shareable filters |
| `useState` / the form library | Drafts and ephemeral UI |
| Query | Server-backed reads |
| Locale cookie | Locale only |

No Redux, Zustand, or a second Query client unless binding already uses one.

## Server fetch

Await independent reads in parallel. Missing data calls `notFound()` rather than throwing. Do not round-trip a Route Handler from a Server Component to read data the server can load directly. Fresh request data stays inside a Suspense boundary; do not mark that subtree `"use cache"`.
