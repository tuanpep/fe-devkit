# Stack profiles

Detect from the **nearest** `package.json` to the edited file (the workspace in a monorepo), then binding. A single Next.js product app is the default. Skills still apply; **paths and commands** follow the profile.

## Detection order

1. Binding `profile` when set.
2. `nx` in `package.json` → `nx-mf-host` if a Module Federation config exists, else `nx-apps`.
3. `next` in the workspace `package.json` and no `nx` at the root → **`next-app`** for that workspace. In a Turborepo / Bun / pnpm workspace with several Next apps, each app gets its own profile and binding; packages without `next` are not `next-app`.
4. `vite` and a single `src/` → `vite-spa`.

| Profile | Signals | Where code goes |
| ------- | ------- | ---------------- |
| **next-app** | `next`, no `nx` | `@fe-next`. Thin `app/` routes, `modules/<feature>/{components,lib,actions.ts}`, shared `lib/`. Console studio: [principles](../../fe-next/references/principles.md). Not enterprise slice folders |
| **workspace monorepo** | `workspaces` / `turbo.json` / `pnpm-workspace.yaml`, no `nx` | Not a layout profile. Resolve per workspace: each Next app is `next-app` with its own binding under `apps/<app>/.cursor/skills/`; shared packages follow their own `AGENTS.md` |
| **nx-mf-host** | `nx`, `@nx/*`, module federation config | `@fe-architecture`. App merges routes; remotes expose `./Module`; lazy inside module `routing/` |
| **nx-apps** | `nx`, no MF | `@fe-architecture` slice layout; simpler deploy |
| **vite-spa** | `vite`, single `src/` | `features/` or `modules/` per binding |
| **mantine-product** | `@mantine/core` | UI library overlay on the profile above. `@fe-components` (API lookup, wrappers, theme consumption, styling) + `fe-ui` binding. Not a different folder layout |
| **antd-product** | `antd` | UI library overlay. `@fe-ui` maps patterns to Ant components. No adapter skill: component APIs from current antd docs (Context7 or ant.design) at the pinned major; design criteria stay in `@fe-ui` |
| **design-system-package** | `@org/ui-*` | Map in `fe-ui` `project-binding.md`; `fe-architecture` module `ui/<role>/` for module-only primitives |

`next-app` worked defaults (Mantine, next-intl, TanStack Query, nuqs, Zod, Vitest, Playwright): [project-binding.next-app.md](../../../templates/repo-bootstrap/project-binding.next-app.md). Use that file when bootstrapping the agents-factory console. Change the rows the repo does not match.

## Version discipline

Read installed versions from the repo lockfile/`package.json`. Global skills are **pattern** SSOT; MCP/docs must match pinned major versions in binding. Bumping a pinned major: `@fe-upgrades` [upgrade-workflow](../../fe-upgrades/references/upgrade-workflow.md); docs must match the target major.
