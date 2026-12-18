# Kit catalog

**Prefix:** `fe-*` (design language: `fe-ui`, `fe-ui-review`, `fe-tokens`) · **Hub:** `@fe-kit`

| Skill | Scope |
| ----- | ----- |
| `fe-kit` | Routing, bindings, bootstrap, verify |
| `fe-next` | Next.js App Router console: `app/` addresses, `modules/` factory capabilities, one client island for the agent studio, RSC, next-intl, Query, URL state |
| `fe-architecture` | Enterprise modules, slices, layers, public API, RQ, Nx/MF, strangler, audits |
| `fe-ui` | Console admin UX, including the P8 agent studio (Ant spec as the pattern language; components from binding) |
| `fe-site` | Public website UX: site page types S1–S9, section patterns, site navigation, mobile-first layout, reading typography, images and video, conversion UX |
| `fe-seo` | Metadata API, canonicals, robots and sitemaps, status codes, social cards, JSON-LD, hreflang, AI search guidance, SEO verification |
| `fe-ui-review` | Audit existing UI: gap reports, refactor plans, flow-based redesign |
| `fe-tokens` | Design-token layers, single source and generate command, theming/brand/dark pipeline, token governance and raw-value lint, Storybook state contract |
| `fe-naming` | Identifiers, paths, hooks, tests, query keys, i18n key *path shape* |
| `fe-forms` | Binding form library (Mantine form, RHF, or Ant), Zod, create/edit, server errors, wizards (UX from `fe-ui`) |
| `fe-testing` | Trophy levels, RTL, MSW, Query, forms, a11y, Playwright scope, visual regression (binding) |
| `fe-i18n` | Keys workflow, ICU/RTL, formatters, CI verify (copy from `fe-ui`) |
| `fe-security` | XSS, auth/BFF, CSRF, redirects, uploads, CSP, embeds |
| `fe-performance` | CWV (LCP/INP/CLS), budgets, SPA route timings, enterprise tables |
| `fe-errors` | Boundaries, chunk recovery, API→UX mapping, correlation ids |
| `fe-observability` | Error reporting, RUM emit, release tags, PII scrub |
| `fe-flags` | Feature-flag evaluation, lifecycle, kill switch, flagged tests |
| `fe-components` | Mantine wrapper APIs, theme consumption, styling, color scheme, and version-matched API lookup (MCP, llms.txt) |
| `fe-url-state` | Search params, shareable list/filter state, router binding |
| `fe-api-contract` | OpenAPI spec pinning and drift, type/client codegen, boundary validation, list conventions, problem details, spec-derived mocks |
| `fe-session` | Session lifecycle UX: 401 re-auth without data loss, idle warning (WCAG 2.2.1), cross-tab login/logout, tenant/org switching, logout cleanup |
| `fe-upgrades` | Dependency and major upgrades: official guide first, one major per PR, codemods, future flags, lockfile/bot/overrides policy, MF version skew, rollback |
| `fe-data-sync` | Optimistic updates and rollback, 409/412 conflicts, polling vs SSE/WebSocket, event-driven invalidation, retry/offline |

**Intentional splits:** `fe-ui` (implement criteria) vs `fe-ui-review` (audit process). `fe-performance` (optimize CWV) vs `fe-observability` (emit/report). `fe-naming` (key path shape) vs `fe-i18n` (workflow/ICU/verify). `fe-ui` (visual criteria), `fe-tokens` (token source and governance), and `fe-components` (Mantine implementation and API lookup). `fe-security` (tokens, CSRF, redirects) vs `fe-session` (session lifecycle UX). `fe-architecture` (query keys, layers) vs `fe-data-sync` (sync behavior on top) vs `fe-api-contract` (backend contract consumption). `fe-next` (Next.js App Router placement) vs `fe-architecture` (enterprise slices). `fe-ui` (signed-in console UX) vs `fe-site` (public, signed-out pages) vs `fe-seo` (search and sharing metadata for those pages).

**Out of scope (first-party):** brand identity and copy strategy, e-commerce catalogs and checkout, keyword research and link building, non-React stacks, full DevOps/CDN, Tailwind / shadcn / React Native as kit skills. The intended Next.js app is the agents-factory console (catalogs plus the P8 studio) via `fe-next` and `fe-ui`.

**Add-ons:** [external-catalog.md](external-catalog.md) (Vercel RBP, composition, PatternsDev, react-doctor, Context7, Mantine upstream).

Repo facts: one [repo-binding-template.md](repo-binding-template.md) (or split files listed in [resolve-binding.md](resolve-binding.md)).

## Coverage map

| Concern | First-party | External / binding |
| ------- | ----------- | ------------------ |
| Next.js App Router console (agents-factory studio) | `fe-next` | Repo binding (`next-app`). Principles: `fe-next/references/principles.md` |
| Public website pages (home, landing, pricing, blog, docs, signup) | `fe-site` | Content source and consent manager in binding |
| Search, social cards, structured data, hreflang | `fe-seo` | Search Console in binding |
| Admin list/detail/form UX | `fe-ui`, `fe-ui-review` | P8 studio workspace in `fe-ui` page templates |
| Redesign of existing flows | `fe-ui-review` (Redesign mode) → `fe-testing`, `fe-architecture`, `fe-flags`, `fe-url-state` | - |
| Color use / contrast | `fe-ui` (`color-and-contrast`) | Theme overrides in binding |
| Accessibility (WCAG 2.2, ARIA widgets) | `fe-ui` (`accessibility-wcag`, `wcag-22-and-aria-patterns`), `fe-testing` | Conformance audit → specialist |
| Design tokens / theming | `fe-tokens` | Token pipeline tool in binding |
| Export / import / print | `fe-ui` (UX), `fe-architecture` (`file-transfer`) | Job API, PDF service in binding |
| API contract / codegen | `fe-api-contract` | Generator tool in binding |
| Optimistic, conflicts, live updates | `fe-data-sync` | Realtime transport in binding |
| Session lifecycle / tenant switch | `fe-session` | IdP config → platform |
| Dates / time zones | `fe-i18n` (`datetime-and-timezones`) | Date library in binding |
| Large tables / long forms | `fe-performance` (`large-tables-and-forms`) | Virtualizer library in binding |
| Dependency upgrades / ADRs | `fe-upgrades`, `fe-architecture` (`decision-records`) | Update bot in binding |
| Slice layout, RQ, Nx/MF | `fe-architecture` | FSD/Bulletproof cites in architecture refs |
| Forms / URL filters | `fe-forms`, `fe-url-state` | - |
| Tests | `fe-testing` | - |
| i18n / security / naming | matching `fe-*` | - |
| Git workflow | - | Repository Git policy / `AGENTS.md` |
| CWV optimize | `fe-performance` | Vercel `react-best-practices` (user-level) |
| Client resilience | `fe-errors` | - |
| Telemetry emit | `fe-observability` | Vendor SDK in binding |
| Feature flags | `fe-flags` | Flag service IAM → platform |
| React composition, component APIs | `fe-components` (Mantine) | PatternsDev + Vercel `composition-patterns` (add-on) |
| Theme, tokens, styling, dark mode | `fe-components` (Mantine v7+) | Other stacks out of scope |
| Mantine APIs | `fe-components` | `mantinedev/skills` (user-level) |
