---
name: bootstrap-repo
description: Scaffold per-repo project-binding files for DX FE DevKit (paths, commands, UI stack map).
---

# Bootstrap repo bindings

1. Read `skills/fe-kit/references/bootstrap-repo.md`.
2. Copy templates from `templates/repo-bootstrap/` into the **target repository** under `.cursor/skills/`.
3. If `package.json` has `next` and not `nx`, copy `templates/repo-bootstrap/project-binding.next-app.md`. Otherwise copy `templates/repo-bootstrap/project-binding.md` and fill it from `skills/fe-kit/references/repo-binding-template.md`.
4. Fill paths, lint/test commands, locales, and the design-system mapping from the repo's `package.json` and folders.
5. Add a root `AGENTS.md` pointer: `@fe-kit`, plus `@fe-next` on a Next.js app.