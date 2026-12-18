---
name: fe-next
description: >-
  Placement for a Next.js App Router console (agents-factory studio): thin
  app/ routes, modules/<feature> for factory capabilities, one client island
  for the agent workspace, next-intl, TanStack Query, URL search state, Zod
  forms, Vitest, and Playwright. Use when the repo depends on next and is not
  an Nx workspace — adding routes, the studio, server actions, copy, or moving
  files. Binding profile next-app. Hub fe-kit.
---

# Next.js console

Default profile for a **single Next.js App Router console**: the studio for an agents factory, plus the catalogs and settings around it. Principles: [principles](references/principles.md). Enterprise Nx / Module Federation / `features/<slice>/{api,data,domain,ui}` applies only when binding says `enterprise-slices` or the repo has `nx`.

**Paths win in this order:** repo `AGENTS.md` → `.cursor/skills/project-binding.md` → this skill. If two kit docs disagree on a `next-app` path, [placement](references/placement.md) wins. If they disagree on the studio shape (client island, editor session, run stream), [principles](references/principles.md) wins.

Read the installed Next docs before using framework APIs: `node_modules/next/dist/docs/` (see root `AGENTS.md` when Next wrote one). This skill owns **where code goes**, not Next version trivia.

## Before you code

1. Confirm `next` is in `package.json` and `nx` is not. If `nx` is present, stop and use `@fe-architecture`.
2. Read binding. Worked defaults: [project-binding.next-app.md](../../templates/repo-bootstrap/project-binding.next-app.md).
3. Read the binding's **Backend** row (`in-app` or `external-api`, see [data](references/data.md#write-door)) and **Studio** row. The studio workspace rules in [principles](references/principles.md) §3–5 apply only when the binding says the product has a P8 studio route.
4. Read [principles](references/principles.md) and [placement](references/placement.md) once per task, then only the row below.

## Task routing

| Task | Read |
| ---- | ---- |
| New route or page | [layout](references/layout.md), [i18n](references/i18n.md) |
| Studio workspace (canvas, inspector, run) | [principles](references/principles.md), [boundaries](references/boundaries.md), [data](references/data.md), `@fe-ui` P8 |
| New feature module | [slicing](references/slicing.md), [layout](references/layout.md), [boundaries](references/boundaries.md) |
| List + URL filters | [data](references/data.md), `@fe-url-state` |
| Form + validation | [forms](references/forms.md), `@fe-forms` |
| Public, signed-out pages (home, pricing, blog, docs) | `@fe-site` [placement-next](../fe-site/references/placement-next.md), `@fe-seo` |
| Shell, nav, shared controls | [ui](references/ui.md), [placement](references/placement.md) |
| Server Actions, auth, env | [boundaries](references/boundaries.md) |
| Cache, params, proxy | [runtime](references/runtime.md) |
| Copy / locales | [i18n](references/i18n.md), `@fe-i18n` |
| Tests | [testing](references/testing.md), `@fe-testing` |
| Screen UX (density, empty, forms) | `@fe-ui` patterns; map widgets from binding, not from Ant imports |
| Mantine props | `@fe-components` [mantine-docs](../fe-components/references/mantine-docs.md) when `@mantine/*` is installed |
| Git | Repository Git policy / `AGENTS.md` |

## Stack the profile expects

Detect from `package.json`. Do not add a second library for the same job.

| Job | When this package is installed |
| --- | ------------------------------ |
| Routes | `next` (App Router, `app/`) |
| UI | `@mantine/core` → Mantine first; `antd` → Ant components via `@fe-ui` binding; otherwise the design-system package named in binding |
| Server state | `@tanstack/react-query`, else the cache the binding names |
| URL state | `nuqs`, else `useSearchParams` (`@fe-url-state`) |
| Copy | `next-intl` |
| Validation | `zod` (import path follows the installed major; Zod 4 uses `zod/v4`) |
| Forms | `@mantine/form` when Mantine is the UI kit; React Hook Form only when binding says so |
| Unit / E2E | `vitest` + `@playwright/test` |
| Package manager | `packageManager` field, else the lockfile (`bun.lock`, `pnpm-lock.yaml`, `package-lock.json`) |

## Verify

Run the binding `check` command (typecheck, lint, unit tests, i18n parity, production build). Do not invent a command the repo does not have.
