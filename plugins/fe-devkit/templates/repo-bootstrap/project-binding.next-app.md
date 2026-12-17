# project-binding.md

Copy to `.cursor/skills/project-binding.md` in a **single Next.js App Router repo**.

Profile: `next-app`.

Replace any row the repo does not use. Do not add Nx, `src/`, or `features/<slice>/{api,data,domain,ui}` to match the enterprise profile.

## Layout (`fe-next`)

| Field | Value |
| ----- | ----- |
| Profile | `next-app` |
| App routes | `app/` |
| Feature modules | `modules/<feature>/` |
| Feature UI | `modules/<feature>/components/` |
| Feature logic | `modules/<feature>/lib/` |
| Feature writes | `modules/<feature>/actions.ts` |
| Shared presentational UI | `modules/ui/components/` (plain props only) |
| Feature-agnostic code | `lib/` (i18n, query client, env) |
| Copy | `messages/<locale>.json` |
| Unit tests | colocated `*.test.ts(x)`; lib-only may use `__tests__/` |
| E2E | `e2e/*.spec.ts` |
| Test wrapper | the repo's render helper, if it has one (`test-utils/render`). Do not add one for a single test |
| Env module | the one file the repo already has (`app/env.ts` or `lib/env.ts`) |
| Import alias | `@/` |
| Do not add | `src/`, `pages/`, `packages/`, root `components/`, `hooks/`, `services/`, `middleware.ts` on Next.js 16+ |
| Product | Agents-factory console. Shape: `fe-next` `references/principles.md`. Studio screen: `fe-ui` P8 |

## Commands

Package manager: `packageManager` in `package.json`, else `bun` when `bun.lock` exists, `pnpm` when `pnpm-lock.yaml` exists, else `npm`.

| Field | Value |
| ----- | ----- |
| dev | `<pm> run dev` |
| check | `<pm> run check` |
| typecheck | `<pm> run typecheck` |
| lint | `<pm> run lint` |
| unit | `<pm> run test:run` |
| e2e | `<pm> run test:e2e` |
| i18n verify | `<pm> run i18n:check` |

If a script is missing, use the script the repo already has. Do not invent one.

## Git (repository Git policy / `AGENTS.md`)

| Field | Value |
| ----- | ----- |
| Workflow model | `github-flow` |
| Default branch | `dev` when that branch exists, else `main` |
| Feature branch prefix | `feat/` |
| Commit format | `conventional` |
| PR merge method | squash |
| Protected branches | default branch |

## UI (`fe-ui` + `fe-mantine` or Ant)

| Field | Value |
| ----- | ----- |
| Library | `@mantine/core` when installed; `antd` when that is installed instead |
| Styles | library defaults; CSS modules only when the library cannot do the layout |
| Icons | named imports from the icon package already in `package.json` |
| Screen UX | `@fe-ui` patterns (one job, one density). Map widgets to the library above |

## Data and URL state

| Field | Value |
| ----- | ----- |
| Server state | `@tanstack/react-query` |
| Query client | `lib/query/get-query-client.ts` |
| Providers | `app/providers.tsx` |
| Router | `next-app` |
| Search update API | `nuqs` when installed, else `useSearchParams` |
| Parsers | `modules/<feature>/lib/search-params.ts` |
| History | `replace` while editing filters |
| Write door | feature `actions.ts`; `app/api` only for non-React clients |
| Editor session | `modules/<feature>/lib/editor-session.ts` for the open studio draft and run buffer only. Saved definitions stay in Query |

## Forms (`fe-forms`)

| Field | Value |
| ----- | ----- |
| Form library | `@mantine/form` when Mantine is the UI kit |
| Schema | `zod` (Zod 4: `import { z } from "zod/v4"`) |
| Schema path | `modules/<feature>/lib/schema.ts` |
| Client resolver | only if `mantine-form-zod-resolver` is already installed |
| Server | action re-parses the same schema; expected errors are return values |

## i18n (`fe-i18n`)

| Field | Value |
| ----- | ----- |
| Library | `next-intl` |
| Routing | cookie, no `[locale]` segment |
| Cookie | name from the repo (example `APP_LOCALE`) |
| Files | `messages/<locale>.json` |
| Default locale | from the repo (example `vi`) |
| Shipped locales | from the repo (example `vi`, `en`) |
| Client hook | `useTranslations` |
| Server | `getTranslations` from `next-intl/server` |
| Verify | same keys in every shipped file |

## Testing (`fe-testing`)

| Field | Value |
| ----- | ----- |
| Runner | Vitest when `vitest` is installed; otherwise the repo's unit runner |
| E2E | Playwright |
| Queries | `getByRole` |
| Mock boundary | the repo's single fetch helper, not `useQuery` |
| Colocated spec | yes for screens |

## Security (`fe-security`)

| Field | Value |
| ----- | ----- |
| Auth | the repo's session module; pages do not receive tokens |
| Redirect params | same-origin relative paths only (`next`, `returnUrl`) |
| Env | validated module; no `NEXT_PUBLIC_` secrets |
