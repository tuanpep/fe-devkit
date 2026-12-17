---
name: fe-kit
description: >-
  Hub for FE DevKit. Routes the Next.js agents-factory console to fe-next, and
  enterprise or other React apps through fe-architecture, fe-ui, fe-ui-review,
  fe-testing, fe-forms, fe-i18n, fe-security, fe-performance, fe-errors,
  fe-observability, fe-flags, fe-naming, fe-mantine, fe-components, fe-url-state,
  fe-api-contract, fe-data-sync, fe-session, fe-tokens, fe-upgrades. Resolves
  repo-binding before UI work.
---

# FE kit

Catalog, coverage, out of scope: [kit-catalog](references/kit-catalog.md). External picks: [external-catalog](references/external-catalog.md).

## Before you code

1. `AGENTS.md` (root + module).
2. [resolve-binding](references/resolve-binding.md).
3. Route from table. Default entry: that skill `SKILL.md` task table.

## Routing

| Task | Skill | Entry if not task table |
| ---- | ----- | ----------------------- |
| Next.js App Router placement (`next` and no `nx`) | `@fe-next` | `SKILL.md` → [principles](../fe-next/references/principles.md), then the task table |
| Studio / console workspace UX | `@fe-ui` | [page-templates](../fe-ui/references/page-templates.md) § P8, [navigation-admin-ia](../fe-ui/references/navigation-admin-ia.md) |
| Structure, queries, Nx, MF | `@fe-architecture` | `SKILL.md` → task table. Skip when profile is `next-app` |
| Task-UI / admin screen UX (implement) | `@fe-ui` | Design workflow (`context-to-choices`). Map components from binding (Mantine or Ant), not from an Ant import |
| Ant spec slug lookup | `@fe-ui` | `references/ant-spec-index.md` |
| UX audit | `@fe-ui-review` | `references/audit-workflow.md` |
| UX redesign / current-flow audit | `@fe-ui-review` (Redesign mode) | `references/flow-discovery.md` |
| Color budget / contrast | `@fe-ui` | `references/color-and-contrast.md` |
| WCAG 2.2, ARIA widget patterns, screen-reader check | `@fe-ui` | `references/wcag-22-and-aria-patterns.md` |
| Export, import, print | `@fe-ui` (UX), `@fe-architecture` (engineering) | `references/export-import-print.md`, `references/file-transfer.md` |
| Design tokens, theme source, token naming, token lint/drift | `@fe-tokens` | |
| Dependency or major-version upgrade, update-bot PRs, overrides | `@fe-upgrades` | |
| Dates, times, time zones | `@fe-i18n` | `references/datetime-and-timezones.md` |
| Large tables, long forms performance | `@fe-performance` | `references/large-tables-and-forms.md` |
| Architecture decision record (ADR) | `@fe-architecture` | `references/decision-records.md` |
| Names and files | `@fe-naming` | |
| Forms (implementation) | `@fe-forms` | |
| Tests | `@fe-testing` | |
| i18n keys / verify | `@fe-i18n` | |
| SPA security | `@fe-security` | |
| CWV / bundle optimize | `@fe-performance` | |
| Boundaries, chunk recovery, API→UX | `@fe-errors` | |
| Error reporting, RUM emit, release tags | `@fe-observability` | |
| Feature flags | `@fe-flags` | |
| Mantine API lookup | `@fe-mantine` | version + docs workflow |
| Mantine wrapper APIs, theme consumption, styling, dark mode | `@fe-components` | |
| Git branches, commits, PRs | Repository Git policy / `AGENTS.md` | |
| URL search params, list filters | `@fe-url-state` | |
| Session expiry, re-auth, idle timeout, multi-tab logout, tenant/org switch | `@fe-session` | |
| OpenAPI codegen, response validation, list pagination/sort contract | `@fe-api-contract` | |
| Optimistic updates, 409/412 conflicts, polling, SSE/WebSocket, retry/offline | `@fe-data-sync` | |
| Verify gates | [verify-matrix](references/verify-matrix.md) | Binding commands |

## Bootstrap

[bootstrap-repo](references/bootstrap-repo.md) · [repo-binding-template](references/repo-binding-template.md) · [stack-profiles](references/stack-profiles.md)
