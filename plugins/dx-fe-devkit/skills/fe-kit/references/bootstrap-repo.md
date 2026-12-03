# Bootstrap a consumer repo

1. Install **dx-fe-devkit** plugin (or team marketplace).
2. Root `AGENTS.md` — commands, git policy (**`@fe-git-workflow`** + binding), **`@fe-kit`** pointer. For a Next.js app, also point at **`@fe-next`**.
3. Pick a binding:
   - `next` in `package.json` and no `nx`: copy [project-binding.next-app.md](../../../templates/repo-bootstrap/project-binding.next-app.md) → `.cursor/skills/project-binding.md`. Fill locales, cookie name, env path, and package manager from the repo.
   - Nx, Vite, or an existing slice layout: copy [repo-binding-template.md](repo-binding-template.md) instead.
4. Optional: `.cursor/rules/<product>.mdc` for stack overrides.
5. Optional: `mcp.json` Mantine — see `fe-mantine` skill, only when `@mantine/*` is installed.

**Do not** vendor the whole `dx-ui/references/` tree into git.