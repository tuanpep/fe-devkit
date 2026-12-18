# Data and state

[placement](placement.md). One primary source per screen. Do not copy the same record list into Query, context, and component state.

| Need | Use |
| --- | --- |
| Route params, cookies, headers | Async server child under Suspense in the page |
| List filters, sort, page, tab | URL state. `nuqs` parsers in `modules/<feature>/lib/search-params.ts` when `nuqs` is installed; otherwise `@fe-url-state` |
| Read after hydration | TanStack Query when installed, else the binding's server-state cache. The query function calls the repo's one fetch helper or typed client |
| Unsaved studio draft, undo, open run tokens | Editor session inside the workspace island ([principles](principles.md)). Not Query, not a second copy of the saved agent |
| Persisted mutation | [Write door](#write-door) |

## Write door

One path per mutation. Which path depends on the binding's **Backend** row.

| Backend | Write door | Auth |
| ------- | ---------- | ---- |
| `in-app` (default): Next owns data access | `modules/<feature>/actions.ts` for screen mutations; `app/api/**/route.ts` for webhooks, downloads, non-React clients | Each action and route parses with the same Zod schema, checks auth, then performs I/O |
| `external-api`: a separate API server owns data; Next rewrites or proxies `/api/*` to it | The binding's one typed client (for example a contracts-generated `client.*`). No `actions.ts` that re-implement the API | The API server enforces auth and roles. `proxy.ts` host/origin checks are defense in depth. UI hiding is UX only (`@fe-security` [authorization-ui](../../fe-security/references/authorization-ui.md)) |

With `external-api`, a change to what the server sends starts in the shared contract, not in the Next app. Reads use the same client through the binding's server-state cache.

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
