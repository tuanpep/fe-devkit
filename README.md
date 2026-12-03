# DX FE DevKit

Cursor **team marketplace** for the **dx-fe-devkit** plugin.

The default target is a **normal Next.js App Router product app**: thin `app/` routes, feature code in `modules/<feature>/`, shared helpers in `lib/`, `next-intl`, TanStack Query, and Vitest. That is the same shape as a single frontend repo such as a Mantine product app. Nx, Module Federation, and Ant Design admin slices stay in the kit for repos that actually use them.

**Hub:** `@fe-kit` · **Next.js placement:** `@fe-next` · [kit catalog](plugins/dx-fe-devkit/skills/fe-kit/references/kit-catalog.md)

## Use on a Next.js repo

1. Install the plugin (below).
2. In the app repo, copy [`plugins/dx-fe-devkit/templates/repo-bootstrap/project-binding.next-app.md`](plugins/dx-fe-devkit/templates/repo-bootstrap/project-binding.next-app.md) to `.cursor/skills/project-binding.md`.
3. Set locales, the locale cookie, the env module, and the package manager from that repo. Leave Mantine, nuqs, and Vitest rows in place only when those packages are installed.
4. Point the root `AGENTS.md` at `@fe-kit` and `@fe-next`.

Agents then keep pages thin and put screens in `modules/`. They do not add `src/` or enterprise `api/` / `data/` / `domain/` / `ui/` slice folders unless the binding profile is `enterprise-slices`.

## Layout

```text
.cursor-plugin/marketplace.json
plugins/dx-fe-devkit/
├── .cursor-plugin/plugin.json
├── skills/          fe-next is the Next.js profile
├── rules/ · commands/ · mcp.json
└── templates/repo-bootstrap/project-binding.next-app.md
```

Official refs: [Plugins](https://cursor.com/docs/plugins), [Plugins reference](https://cursor.com/docs/reference/plugins).

## Install from Git

Dashboard **Plugins & MCPs → Team Marketplaces → Import from Repo** (or install from marketplace). Cursor resolves `source: dx-fe-devkit` with `pluginRoot: plugins` to `plugins/dx-fe-devkit/.cursor-plugin/plugin.json`.

After import, **Refresh** the marketplace if needed, then install **dx-fe-devkit** in **Customize → Plugins**.

## Local (dev / verify)

```bash
./scripts/link-local-plugin.sh
```

```powershell
.\scripts\link-local-plugin.ps1
```

Then **Developer: Reload Window** → enable **dx-fe-devkit** in **Customize → Plugins**.

This repo generalizes [tuanpep/dx-devkit](https://github.com/tuanpep/dx-devkit) so the same kit fits a single Next.js frontend.

MIT — [LICENSE](LICENSE)
