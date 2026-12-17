# Boundaries

| Entry | Does | Does not |
| --- | --- | --- |
| Layout | Chrome, providers | Authorize a record by itself |
| Page | Await params, `notFound()`, render one screen | Own the list, form, or store |
| `lib/` | Pure functions | React, fetch, secrets |
| `actions.ts` or `route.ts` | One write door: Zod, auth, I/O | Trust the page's check as enough |
| Client screen | Input, Query, URL state | Secrets, `server-only` modules |
| Studio island | Draft, selection chrome, open run buffer | Saved definition, tokens, the settled trace |

Server Components by default. Add `"use client"` on the catalog screen that needs state, events, or browser APIs. Add it once on the studio workspace island ([principles](principles.md)). Not on the page, and not on the console layout. Interactive nav is a client child of that layout.

**Props into client components:** ids, labels, and plain rows or a plain definition snapshot. Never tokens, session objects, or raw API blobs. Server-rendered title and empty-state copy can cross as `children` so those modules stay on the server.

**Env:** one validated module (`app/env.ts` or `lib/env.ts`, whichever the repo has). No `NEXT_PUBLIC_` secrets. No second env parser.

**HTTP:** one client helper, path from binding. No user-controlled fetch URLs.

**Redirects:** `next`, `returnUrl`, and `redirect` query params stay on an allowlist of same-origin relative paths (`@fe-security`).
