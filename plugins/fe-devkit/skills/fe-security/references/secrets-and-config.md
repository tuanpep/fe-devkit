# Secrets & client config

Anything in the client bundle is **public**: `NEXT_PUBLIC_*` (Next.js), `NX_PUBLIC_*` (Nx), `VITE_*` (Vite), and any value passed as a prop to a client component.

## Never ship in client

- API shared secrets, HMAC keys, private keys
- Internal admin URLs that bypass auth when visited
- Service account credentials
- “Security through obscurity” feature flags that grant write access

## Acceptable public config

- OAuth **client id** (public client)
- Analytics measurement IDs when product accepts visibility
- Feature toggle **names** — not secret values that unlock server paths (lifecycle → `@fe-flags`)
- Known API **base URL** for environment

## Next.js (`next-app`)

- `NEXT_PUBLIC_*` values are inlined into the client bundle at build time. Everything else in `process.env` is server-only and must be read only in Server Components, Route Handlers, Server Actions, or `proxy.ts`.
- Modules that read server env or secrets start with `import 'server-only'`, so a client import fails the build.
- A server value passed as a prop into a `"use client"` component ships to the browser. Pass ids and labels, not tokens or config objects ([fe-next boundaries](../../fe-next/references/boundaries.md)).
- Read env through the binding's env module, not scattered `process.env` calls.

## Build pipeline

- Scan PRs that add new public env references (`NEXT_PUBLIC_*`, `process.env.NX_PUBLIC`, `import.meta.env`).
- Source maps: binding policy for public vs private hosting (maps can leak paths) — upload/scrub → `@fe-observability`.

- Spec-fetch tokens belong in CI secrets: `@fe-api-contract` [contract-sources](../../fe-api-contract/references/contract-sources.md).

## Logs & errors

- Do not log PII, tokens, or full authorization headers in browser console in production builds.
- Error boundaries: user-safe message; correlation id from server ok (`@fe-errors` + `@fe-observability`).

## Architectural smell

[fe-architecture architectural-smells](../../fe-architecture/references/architectural-smells.md): public env vars only in FE; never confuse with server secrets.