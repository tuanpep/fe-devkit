# FE DevKit

Cursor **team marketplace** for the **fe-devkit** plugin.

The default target is a **normal Next.js App Router product app**: thin `app/` routes, feature code in `modules/<feature>/`, shared helpers in `lib/`, `next-intl`, TanStack Query, and Vitest. That is the same shape as a single frontend repo such as a Mantine product app. Nx, Module Federation, and Ant Design admin slices stay in the kit for repos that actually use them.

**Hub:** `@fe-kit` · **Next.js placement:** `@fe-next` · [kit catalog](plugins/fe-devkit/skills/fe-kit/references/kit-catalog.md)

**23 skills** around the Next.js App Router default (`fe-next`): architecture, design language (`fe-ui`, `fe-ui-review`, `fe-tokens`), public website UX and SEO (`fe-site`, `fe-seo`), testing, forms, i18n, security, performance, errors, observability, flags, naming, Mantine components, URL state, API contracts, data sync, sessions, and upgrades.

## Use on a Next.js repo

1. Install the plugin (below).
2. In the app repo, copy [`plugins/fe-devkit/templates/repo-bootstrap/project-binding.next-app.md`](plugins/fe-devkit/templates/repo-bootstrap/project-binding.next-app.md) to `.cursor/skills/project-binding.md`.
3. Set locales, the locale cookie, the env module, and the package manager from that repo. Leave Mantine, nuqs, and Vitest rows in place only when those packages are installed.
4. Point the root `AGENTS.md` at `@fe-kit` and `@fe-next`.

Agents then keep pages thin and put screens in `modules/`. They do not add `src/` or enterprise `api/` / `data/` / `domain/` / `ui/` slice folders unless the binding profile is `enterprise-slices`.

## Layout

```text
.cursor-plugin/marketplace.json
plugins/fe-devkit/
├── .cursor-plugin/plugin.json
├── skills/          fe-next is the Next.js profile
├── rules/ · commands/ · mcp.json (Mantine MCP, pinned)
└── templates/repo-bootstrap/project-binding.next-app.md
```

Official refs: [Plugins](https://cursor.com/docs/plugins), [Plugins reference](https://cursor.com/docs/reference/plugins).

## Install from Git

Dashboard **Plugins & MCPs → Team Marketplaces → Import from Repo** (or install from marketplace). Cursor resolves `source: fe-devkit` with `pluginRoot: plugins` to `plugins/fe-devkit/.cursor-plugin/plugin.json`.

After import, **Refresh** the marketplace if needed, then install **fe-devkit** in **Customize → Plugins**.

## Local (dev / verify)

```bash
./scripts/link-local-plugin.sh
```

```powershell
.\scripts\link-local-plugin.ps1
```

Then **Developer: Reload Window** → enable **fe-devkit** in **Customize → Plugins**.

## Checks

```bash
node scripts/check.mjs
```

Validates skill front matter, hub routing, versions, pinned MCP packages, and every relative link and anchor. CI runs it on each push and pull request. After adding or removing a skill, run `node scripts/check.mjs --fix` to regenerate the skill count and lists.

MIT — [LICENSE](LICENSE)
