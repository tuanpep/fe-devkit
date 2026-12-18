# Changelog

## 0.9.0 - 2026-12-18

- New **fe-site** skill for public, signed-out pages: site page types S1–S9 (home, landing, feature, pricing, content index, article, docs, conversion form, utility), section patterns, site navigation, mobile-first layout, reading typography and fluid type, images and video (Next.js 16 `next/image`: `preload` replaces `priority`, `images.qualities` allowlist), conversion UX with an ethics table, Next.js placement (`app/(site)/` route group, static rendering), review checklist, binding schema.
- **fe-site** `site-architecture`: content-noun modules (`marketing`, `blog`, `pricing`, `leads`) instead of one `modules/site`, site chrome in `app/(site)/_components/`, one Zod-validated cached loader per content type shared by page, metadata, sitemap and OG image, CMS block model with an exhaustive renderer, server-only section components, plan data as a single source with the console, form write door, tag revalidation and Draft Mode, monorepo split rules, tests. `fe-next` placement gains site rows and a site ↔ console import ban. Worked example: `fe-site/references/examples/blog-module.md`.
- New **fe-seo** skill: Metadata API and `metadataBase`, streaming metadata for bots, `robots.ts` / `sitemap.ts`, status codes and redirects, `noindex` for the console, Open Graph cards with `opengraph-image` and `ImageResponse`, JSON-LD (FAQ rich results ended May 2026), hreflang with locale URLs, Google's May 2026 AI search guidance (`llms.txt` not used by Google Search), Playwright SEO checks, binding schema.
- `fe-ui` scope now points public pages to `fe-site`; `fe-performance`, `fe-url-state`, `fe-i18n`, `fe-components` out-of-scope lines point to the new skills. `fe-next` placement allows a `[locale]` segment for a multi-locale public site group.
- `fe-ui`: expanded `dashboards-and-viz`, `motion-feedback` (named easing tokens the other docs already referenced), and `multi-step-flows` (create-then-configure, P8 new-agent example). Catalog line for `fe-forms` names the binding form library instead of RHF only.
- Binding templates gain `Public site` and `SEO` sections.

- Merged **fe-mantine** into **fe-components**. Mantine API lookup, MCP setup, and `llms.txt` guidance now live in `fe-components/references/mantine-docs.md`. Every `@fe-mantine` route points there.
- Pinned the Mantine MCP server to `@mantine/mcp-server@9.9.1` in `mcp.json` and in the docs snippet.
- The entry rule attaches only to UI source folders (`app/`, `modules/`, `components/`, `features/`, `src/`) instead of every `.ts`/`.js` file.
- New `scripts/check.mjs` and a GitHub Actions workflow. They check skill front matter (name matches folder, kebab-case, description length, body ≤ 500 lines), hub routing and catalog coverage, one version across manifests and the changelog, rule and command front matter, pinned MCP packages, and relative links with heading anchors. `--fix` regenerates the skill count and skill lists.
- Fixed a stale anchor in `fe-ui-review` verification: the Storybook state matrix now links to `fe-tokens` storybook-contract.
- **fe-architecture**: merged `oss-fe-matrix`, `standards-comparison`, `external-standards-convergence`, and `external-standards-sources` into one `external-standards.md` (cross-slice import policy, FSD and Bulletproof React mapping, sources).
- **fe-ui**: Ant references cut from six files to three. `ant-global-rules-index` and `design-systems-index` were subsets of `ant-spec-index` and are removed. `principles-matrix` moved into `ant-design-deep` (§ Values → ship criteria).
- **fe-security**: public env guidance covers `NEXT_PUBLIC_*`, `import 'server-only'`, and props passed to client components, not only `NX_PUBLIC_*` / `VITE_*`.
- Dropped leftover `dx-fe-devkit` and `sample-admin` wording from the README and Ant docs.
- Tested against a real Turborepo console (Next.js Studio app talking to a separate API server). From that:
  - **Monorepo detection**: profile comes from the nearest `package.json`; a workspace's own `apps/<app>/.cursor/skills/project-binding.md` wins over a root one; workspaces without a binding are out of scope. New `workspace monorepo` row in stack profiles.
  - **Backend topology** in `fe-next` [data](plugins/fe-devkit/skills/fe-next/references/data.md#write-door): `in-app` (Server Actions / route handlers) or `external-api` (one typed client; the API server enforces auth). New `Backend` row in the next-app binding template.
  - **Studio is opt-in**: `fe-next` principles §3–5 (island, editor session, run stream) apply only when the binding's new `Studio` row names a P8 route. Configuration consoles follow `fe-ui` P1–P7.
  - `node scripts/check.mjs --binding <path>` checks a consumer binding for unknown skill names, an outdated kit version, and a missing profile. `resolve-binding` tells agents to read the Migration notes when the binding's version is older.

### Migration from 0.8.0

- Replace `fe-mantine` / `@fe-mantine` with `fe-components` / `@fe-components` in repo bindings, rules, and `AGENTS.md`. Mantine API lookup lives in `fe-components/references/mantine-docs.md`.
- Rename the binding heading `UI (fe-ui + fe-mantine)` to `UI (fe-ui + fe-components)`.
- Add `Backend` and `Studio` rows to a next-app binding, and bump `FE DevKit:` to `0.9.0`.
- Verify with `node scripts/check.mjs --binding <path>` from the plugin repo.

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