# Changelog

## 0.8.0 - 2026-12-17

- Aligned with **dx-fe-devkit v0.8.0** while keeping the Next.js App Router default: profile `next-app`, `@fe-next`, and `templates/repo-bootstrap/project-binding.next-app.md` stay first-class.
- Design skills are **fe-ui**, **fe-ui-review**, and **fe-tokens** (renamed from dx-ui / dx-ui-review / dx-tokens). Content updated with redesign mode, flow discovery, behavior contract, color contrast, WCAG 2.2, ARIA patterns, and scorecard dimension 16.
- New skills: **fe-tokens**, **fe-components**, **fe-api-contract**, **fe-data-sync**, **fe-errors**, **fe-flags**, **fe-observability**, **fe-session**, and **fe-upgrades**.
- Removed the bundled **fe-git-workflow** skill. Git policy stays in each repository's own `AGENTS.md` / instructions.
- Expanded guidance for i18n date/time zones, large tables and forms, import/export/print, architecture decision records, visual regression, and consent-gated product events.
- **fe-kit** routing, kit catalog, stack profiles, verify matrix, and binding templates updated. This release includes 22 skills.

## 0.7.0 - 2026-12-03

- Plugin id is **fe-devkit**. Design skills are **fe-ui** and **fe-ui-review**.
- Install path is `plugins/fe-devkit/`. Local link scripts copy to `~/.cursor/plugins/local/fe-devkit`.

## 0.6.1 — 2026-12-03

- `next-app` placement wins when an older skill still says `domain/`, `data/`, `*.spec`, or an Nx test target.
- i18n source locale comes from the repo binding. `next-intl` uses `useTranslations` / `getTranslations`.
- Page example awaits `params` in the server child. Test wrapper is not required for a single test.
- Fixed relative links in the Mantine binding example, the admin binding example, spacing notes, and the i18n key workflow.

## 0.6.0 — 2026-12-03

- Default profile is a single Next.js App Router product app (`next-app`), the same shape as a normal frontend repo: thin `app/` routes, `modules/<feature>/{components,lib,actions.ts}`, shared `lib/`.
- New **fe-next** skill (14 skills): placement, RSC boundaries, next-intl, TanStack Query, nuqs, Zod forms, Vitest, Playwright.
- Worked binding: `templates/repo-bootstrap/project-binding.next-app.md`.
- Nx, Module Federation, and Ant Design slice folders apply only when the repo has `nx` or binding says `enterprise-slices`.
- `fe-kit` routing, stack profiles, verify matrix, and the entry rule follow that split.
- Local install script for macOS and Linux: `scripts/link-local-plugin.sh`.

## 0.5.0 — 2026-11-19

- New **fe-url-state** skill: URL search params for list filters, parse/validate, router binding, React Query sync (13 skills).
- **fe-kit** routing, **kit-catalog**, **repo-binding-template**, and marketplace/plugin manifests updated.

## 0.4.0 — 2026-11-19

- Hub-style expansion for **fe-performance**, **fe-security**, **fe-testing**, **fe-forms**, **fe-naming**, **fe-i18n** (reference docs + binding fields).
- **fe-architecture**: agent workflow, standards comparison, richer feature boundaries.
- New **fe-git-workflow** skill (12 skills); **fe-kit** routing and **repo-binding-template** updated.
- **fe-ui** / **fe-ui-review** documentation updates.

## 0.3.2 — 2026-04-01

- Move plugin payload under `plugins/fe-devkit/` so team marketplace `pluginRoot` resolves (fixes install ENOENT).

## 0.3.1 — 2026-04-01

- `fe-ui`: floorplan-first create rules (P1–P7 + one job before layout).
- P1 browse vs work-queue chrome; table find/compare/open/act checklist.
- Density = task / one density per page; essentials-first forms; space/border before elevation.
- Expanded agent anti-patterns for mixed jobs, mixed density, and all-fields-visible defaults.
- `context-to-choices`: map feature brief → best pattern/surface/density/filter options before layout.
- Restraint: **no unnecessary hint/help** (default label-only; prefer validation over standing helpers).

## 0.3.0 — 2026-03-26

- Removed legacy alias skills and duplicate binding stubs.
- Merged **fe-data-access** and **fe-nx** into **fe-architecture** (`api-errors`, `nx-and-mf`).
- Unified **kit-catalog**, **repo-binding-template**, slimmer satellite skills.
- 11 skills total (down from 15 + aliases).

## 0.2.0 — 2026-03-26

- Expanded skills; renamed ids (`fe-kit`, `fe-architecture`, …).

## 0.1.0 — 2026-03-26

- Initial plugin.