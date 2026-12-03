# Kit catalog

**Prefix:** `fe-*` = engineering · `dx-*` = design language · **Hub:** `@fe-kit`

| Skill | Scope |
| ----- | ----- |
| `fe-kit` | Routing, bindings, bootstrap, verify |
| `fe-next` | Next.js App Router product app: `app/`, `modules/`, `lib/`, RSC, next-intl, Query, URL state |
| `fe-architecture` | Enterprise modules, slices, layers, public API, RQ, Nx/MF, strangler, audits |
| `dx-ui` | Task-UI patterns (Ant spec as the pattern language; components from binding) |
| `dx-ui-review` | UX gap reports & refactor plans |
| `fe-naming` | Identifiers, paths, hooks, tests, query keys, i18n keys |
| `fe-forms` | Zod with Mantine or React Hook Form, create/edit, server errors, wizards (UX from `dx-ui`) |
| `fe-testing` | Trophy levels, Vitest or Jest, RTL, MSW, Query, forms, a11y, Playwright scope |
| `fe-i18n` | Keys, ICU/RTL, formatters, CI verify (copy from `dx-ui`) |
| `fe-security` | XSS, auth/BFF, CSRF, redirects, uploads, CSP, embeds |
| `fe-performance` | CWV (LCP/INP/CLS), budgets, SPA route timings, enterprise tables |
| `fe-mantine` | Mantine MCP & version discipline |
| `fe-git-workflow` | Branching model, commits, PRs, releases (binding) |
| `fe-url-state` | Search params, shareable list/filter state, router binding |

**Out of scope:** marketing sites, non-React stacks, full DevOps/CDN. A signed-in product app (auth, settings, records) is in scope via `fe-next` even when it is not an admin console.

**Add-ons:** [external-catalog.md](external-catalog.md) (react-doctor, Context7, DevTools MCP).

Repo facts: one [repo-binding-template.md](repo-binding-template.md) (or split files listed in [resolve-binding.md](resolve-binding.md)).