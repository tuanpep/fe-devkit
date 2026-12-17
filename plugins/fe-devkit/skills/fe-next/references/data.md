# Data and state

[placement](placement.md). One primary source per screen. Do not copy the same record list into Query, context, and component state.

| Need | Use |
| --- | --- |
| Route params, cookies, headers | Async server child under Suspense in the page |
| List filters, sort, page, tab | URL state. `nuqs` parsers in `modules/<feature>/lib/search-params.ts` when `nuqs` is installed; otherwise `@fe-url-state` |
| Read after hydration | TanStack Query. `queryFn` calls the repo's one fetch helper or a route URL |
| Unsaved studio draft, undo, open run tokens | Editor session inside the workspace island ([principles](principles.md)). Not Query, not a second copy of the saved agent |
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
| `useState` / the form library | Field drafts on catalog forms, ephemeral UI |
| Editor session (`lib/editor-session.ts`) | Studio draft and the open run buffer only |
| Query | Server-backed reads, including a run after it settles |
| Locale cookie | Locale only |

No app-wide Redux or Zustand, and no second Query client, unless binding already uses one. The editor session is not that store: it mounts with the studio island and drops on leave. A draft that must survive refresh is saved through the write door.

## Server fetch

Await independent reads in parallel. Missing data calls `notFound()` rather than throwing. Do not round-trip a Route Handler from a Server Component to read data the server can load directly. Fresh request data stays inside a Suspense boundary; do not mark that subtree `"use cache"`.

Open run tokens are a stream into the editor session. Invalidate the run query when the run settles. Transport and cleanup: `@fe-data-sync`.
