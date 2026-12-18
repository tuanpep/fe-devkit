# Resolve binding

| Step | Location |
| ---- | -------- |
| 1 | Repo `AGENTS.md` |
| 1a | Monorepo (`workspaces` in root `package.json`, `turbo.json`, `pnpm-workspace.yaml`): find the workspace that owns the edited file (nearest `package.json`). Read its `AGENTS.md`, then its `.cursor/skills/project-binding.md` (for example `apps/studio/.cursor/skills/project-binding.md`). A workspace binding wins over a repo-root one. No binding for that workspace: the kit does not apply there unless the user asks |
| 2 | `.cursor/skills/project-binding.md` (monolith) **if present** — read only relevant sections from [repo-binding-template](repo-binding-template.md) |
| 3 | Otherwise, `.cursor/skills/<owning-skill>/references/project-binding.md` for each relevant section. Mantine concerns split by owner: theme, provider, tokens, wrappers, Mantine version, forms stack, upstream skills → `fe-components`; table / form / dialog UX mapping → `fe-ui` |
| 4 | Module `AGENTS.md` — wins for that product |

Monolith vs split: use one style per repo, not both duplicated.

If both exist, use the monolith and report conflicting split facts. If a required fact is missing, inspect the consumer repo for direct evidence and report what remains unbound; do not promote a plugin example to product policy.

## Kit version

A binding records the kit version it was written against (`FE DevKit: 0.8.0`). If it is older than the installed plugin, read the **Migration** notes in the plugin `CHANGELOG.md` for every release in between before trusting skill names in the binding, and tell the user which rows need updating. Do not rewrite the binding silently.

To check a binding mechanically from the plugin repo: `node scripts/check.mjs --binding <path-to-project-binding.md>`.

Kit patterns stay in the plugin; **paths, commands, and component names** stay in git only.
