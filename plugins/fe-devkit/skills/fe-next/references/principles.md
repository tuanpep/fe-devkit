# Architecture principles (console studio)

Placement paths: [placement](placement.md). This file is the product shape for profile `next-app`.

**When this applies.** §1, §2 (shell), §6 and §7 apply to every `next-app` console. The studio workspace parts (§2 panes, §3 island, §4 editor session, §5 run stream) apply only when the binding's **Studio** row names a P8 route. A configuration console without a live graph or run (catalog, forms, settings) follows `@fe-ui` P1–P7 and skips them.

**Product.** A signed-in Next.js console for an agents factory. Operators author an agent (instructions, tools, knowledge, graph), run it, and read the trace. Catalogs, evals, and settings stay ordinary admin screens (`@fe-ui` P1–P7). The studio route is the workspace (`@fe-ui` P8).

**Evidence used to set these rules**

| Source | What we took |
| ------ | ------------ |
| [Next.js project structure](https://nextjs.org/docs/app/getting-started/project-structure) | Only `page` and `route` are public. Colocation inside `app/` is legal. Private `_folders` opt out of routing. Code may also live outside `app/`. |
| [Server and client boundary](https://nextjs.org/docs/app/guides/server-and-client-boundary) | `"use client"` pulls imports into the client bundle. Serializable props cross the boundary. A rendered Server Component can cross as `children` without its module joining the client graph. |
| [Route groups](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups) | Groups omit themselves from the URL. Two root layouts (no shared `app/layout.tsx`) full-reload on navigation between them. |
| [LangSmith Studio](https://docs.langchain.com/langsmith/studio) | One agent, two presentations: graph mode and chat mode. Threads, assistants, and checkpoints stay attached to that agent. |
| n8n, Dify, Copilot Studio | The graph is the spec and the run map. Node config, step data, and the test conversation sit on that surface. Publish is a later step. |

Enterprise Nx slices stay in `@fe-architecture`. Do not grow `api/` `data/` `domain/` folders here to host the studio.

## 1. Routes are addresses. Modules are capabilities

Next.js allows colocating UI under `app/`, including `_components` and `_lib`. This kit still keeps a capability in `modules/<feature>/`. One agent is opened from the catalog, the studio, the runs list, and evals. Colocating that UI under a single URL duplicates it.

`app/` is the address book: root layout, route-group shells, `page`, `loading`, `error`, `not-found`. A private `_folder` is only for chrome that one segment uses and no other route imports (the shell skeleton). Feature screens, schemas, and writes stay in the module.

## 2. One console shell. Panes are regions

```text
app/layout.tsx                 root (html, body, providers)
app/(auth)/                    sign-in
app/(console)/layout.tsx       nav, workspace switcher
app/(console)/agents/page.tsx
app/(console)/agents/[agentId]/page.tsx   studio
app/(console)/runs/page.tsx
app/(console)/settings/...
```

One root layout. `(console)` adds the shell under it. A second root layout for the studio, or a root layout per pane, reloads the document when the operator moves between them.

Canvas, inspector, and run dock are regions inside the studio route. Selected node, selected run, and mode (`graph` or `chat`) are search params on that route, so a shared link reopens the same panes. Parallel route slots (`@canvas`) do not carry that selection.

## 3. Server shell, one client island for the workspace

Server Components by default.

| Surface | Boundary |
| ------- | -------- |
| Root layout, console layout | Server. Interactive nav is a client child with plain props. |
| Page | Server. Awaits params, calls `notFound()`, renders one screen. |
| Catalog screen (list, settings, eval) | `"use client"` on the screen that owns input, Query, and URL state. |
| Studio | `"use client"` once, on the workspace island (canvas or chat, inspector, run dock). |

Files imported by the island are already in the client graph. A second `"use client"` on each leaf does nothing useful. Load the graph renderer and the code editor with `next/dynamic` from the island so catalog routes do not ship them.

Props into the island: ids, labels, and a plain snapshot of the saved definition. Tokens, session objects, and the full run log stay on the server. Server-rendered facts that do not read the draft (a title, an empty-state line) cross as `children`, so their modules stay out of the client bundle.

## 4. Three owners of state

| State | Owner |
| ----- | ----- |
| Saved definition (agent, tool, prompt version, settled run) | TanStack Query. One `QueryClient` ([data](data.md)). |
| Shareable selection (agent id in the path; node, run, mode in the query) | URL. Parsers in `modules/<feature>/lib/search-params.ts`. |
| Editor session (unsaved draft, undo stack, open stream buffer) | `modules/<feature>/lib/editor-session.ts`, created when the island mounts, dropped on unmount. |

The session holds the draft and the live buffer. Query keeps the last saved definition. Do not copy that definition into the session as a second source.

No app-wide Redux or Zustand. The editor session is the only extra store, and only the studio island reads it. Catalog screens do not get a store.

A draft that must survive refresh is a saved draft through the write door. `localStorage` is not a second database.

## 5. Definitions are requests. Runs are streams

Save, publish, and fork go through `modules/<feature>/actions.ts` (Zod, auth, then I/O). One write door ([data](data.md)).

An open run is a stream (SSE unless binding names another transport). Tokens append to the editor-session buffer. When the run reaches a terminal state, invalidate the run query so the runs list and the trace read from the server. Do not poll tokens, and do not write each token into Query.

Reconnect, auth on the stream, and cleanup: `@fe-data-sync` [polling-and-realtime](../../fe-data-sync/references/polling-and-realtime.md). The run stream is owned by the island and closes on unmount. It is not the app-shell notification connection.

`"use cache"` is for stable catalogs (model list, tool schemas) after reading the installed Next docs. The open run, the draft, cookies, and headers stay uncached, inside the narrowest Suspense boundary ([runtime](runtime.md)).

## 6. Slice by factory noun, not by pane

Create a module only when [slicing](slicing.md) says so. Default nouns:

| Module | Owns |
| ------ | ---- |
| `workspaces` | Current factory / org context |
| `agents` | Catalog and the studio island (graph, chat, inspector, run dock) |
| `tools` | Tool catalog and tool form |
| `knowledge` | Sources the agent can read |
| `runs` | Run list and settled trace |
| `evals` | Datasets and experiment results |

Canvas, inspector, chat, and the run dock stay inside `agents` until a second capability owns them. `modules/ui` is shell chrome with plain props only.

A published agent version is an immutable server record. The island edits a draft. Fork-from-checkpoint creates a new run id. It does not rewrite the old run.

## 7. One job on each route

Catalog, eval, and settings routes keep a single `@fe-ui` job (find, review, configure).

The studio route's job is **shape and prove this agent**. Authoring and the live run share that route because the graph is both the spec and the run map. The agent catalog, eval tables, and settings forms stay on their own routes.

## Reject

| Pattern | Fix |
| ------- | --- |
| Feature UI colocated under one `app/` segment that other routes also need | `modules/<feature>/` |
| Studio panes as parallel routes or extra root layouts | Regions plus search params |
| `"use client"` on `page.tsx` or the console layout | Server page, client island |
| Saved agent copied into the editor session | Query for saved, session for the draft |
| Token appended to Query on every event | Session buffer, invalidate on settle |
| `modules/canvas` for a pane of `agents` | Component inside `agents` |
| App-wide store for filters or catalogs | URL and Query |
