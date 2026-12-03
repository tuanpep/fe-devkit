---
name: fe-kit
description: >-
  Hub for DX FE DevKit. Routes a normal Next.js App Router repo to fe-next,
  and enterprise or other React apps to fe-architecture, dx-ui, fe-testing,
  fe-forms, fe-i18n, fe-security, fe-performance, fe-naming, fe-mantine,
  fe-git-workflow, and fe-url-state. Resolves repo-binding before UI work.
---

# FE kit

Catalog: [kit-catalog](references/kit-catalog.md).

## Before you code

1. `AGENTS.md` (root + module).
2. [resolve-binding](references/resolve-binding.md).
3. Route from table below.

## Routing

| Task | Skill | Entry |
| ---- | ----- | ----- |
| Next.js App Router placement (`next` and no `nx`) | `@fe-next` | `SKILL.md` → task table |
| Enterprise slices, Nx, MF, API errors | `@fe-architecture` | `SKILL.md` → task table. Skip when profile is `next-app` |
| Screen UX patterns | `@dx-ui` | Pattern index. Map components from binding (Mantine or Ant), not from an Ant import |
| UX audit | `@dx-ui-review` | `references/audit-workflow.md` |
| Names & files | `@fe-naming` | `SKILL.md` → task table |
| Forms (implementation) | `@fe-forms` | `SKILL.md` → task table |
| Tests | `@fe-testing` | `SKILL.md` → task table |
| i18n keys / verify | `@fe-i18n` | `SKILL.md` → task table |
| SPA security | `@fe-security` | `SKILL.md` → task table |
| CWV / bundle | `@fe-performance` | `SKILL.md` → task table |
| Mantine | `@fe-mantine` | `package.json` + MCP |
| Git branches, commits, PRs | `@fe-git-workflow` | `SKILL.md` → task table |
| URL search params, list filters | `@fe-url-state` | `SKILL.md` → task table |
| Verify gates | [verify-matrix](references/verify-matrix.md) | Binding commands |

## Bootstrap

[bootstrap-repo](references/bootstrap-repo.md) · [repo-binding-template](references/repo-binding-template.md) · [stack-profiles](references/stack-profiles.md)