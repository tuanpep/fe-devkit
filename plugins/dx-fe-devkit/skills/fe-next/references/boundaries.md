# Boundaries

| Entry | Does | Does not |
| --- | --- | --- |
| Layout | Chrome, providers | Authorize a record by itself |
| Page | Await params, `notFound()`, render one screen | Own the list, form, or store |
| `lib/` | Pure functions | React, fetch, secrets |
| `actions.ts` or `route.ts` | One write door: Zod, auth, I/O | Trust the page's check as enough |
| Client screen | Input, Query, URL state | Secrets, `server-only` modules |

Server Components by default. Add `"use client"` on the module screen that needs state, events, or browser APIs — not on the page, and not on a new layout wrapper, unless that layout itself is interactive.

**Props into client components:** ids, labels, and plain rows. Never tokens, session objects, or raw API blobs.

**Env:** one validated module (`app/env.ts` or `lib/env.ts`, whichever the repo has). No `NEXT_PUBLIC_` secrets. No second env parser.

**HTTP:** one client helper, path from binding. No user-controlled fetch URLs.

**Redirects:** `next`, `returnUrl`, and `redirect` query params stay on an allowlist of same-origin relative paths (`@fe-security`).
