# Runtime

Confirm APIs against `node_modules/next/dist/docs/` for the installed major.

## Async request APIs

On Next.js 16+, `params`, `searchParams`, `cookies()`, and `headers()` are async. Await them in Server Components. In Client Components, use `React.use()`. The page pattern is an async child under Suspense ([layout](layout.md)).

## Cache

When `next.config` enables `cacheComponents`, keep cookies, headers, and search params inside the narrowest Suspense boundary. Use `"use cache"` only after reading the bundled caching doc. Prefer the current `revalidateTag` / `refresh` APIs from those docs.

## Proxy

Next.js 16 uses root `proxy.ts` (`export function proxy`) for request interception. Do not add `middleware.ts` on that major. The proxy does not own locale prefixes or record authorization.

## Performance

- `"use client"` on a catalog screen, or once on the studio island. Not on every leaf. Graph renderer and code editor load with `next/dynamic` from that island ([principles](principles.md)).
- Named icon imports. Enable `optimizePackageImports` for the icon package when the repo already does.
- Slow I/O in the async Suspense child. Parallelize independent fetches.
- In-app links use `next/link`.
- One top loading indicator in `providers.tsx` if the repo has one. Do not add a second.
- Do not pass large API payloads into client components.

Ship with the binding build command. Bundle analysis only when the repo already has an analyze script (`@fe-performance`).
