---
name: fe-testing
description: >-
  React test levels (static, unit, integration, E2E). Vitest and *.test.ts(x)
  on profile next-app; Jest and *.spec.ts(x) when binding says so. React
  Testing Library, MSW, React Query, forms, a11y (jest-axe when bound), and
  Playwright scope and auth. Binding fe-testing. Use when adding tests,
  choosing depth, mocking HTTP, or fixing flaky CI.
---

# FE testing

Binding: [repo-binding](../fe-kit/references/repo-binding-template.md#testing-fe-testing) via `@fe-kit` [resolve-binding](../fe-kit/references/resolve-binding.md). Schema: [project-binding-schema](references/project-binding-schema.md).

**Architecture alignment:** on profile `next-app`, colocate `*.test.ts(x)` with `modules/<feature>/` and use Vitest (`@fe-next` [testing](../fe-next/references/testing.md)). On enterprise slices, specs colocate with `features/<slice>/` layers per `@fe-architecture`. Behavior tests over implementation details. Jest applies when binding says Jest.

## Principles

1. **Testing Trophy** — integration with real providers + MSW. Thin E2E. Static (types/lint) is the baseline ([test-levels](references/test-levels.md)).
2. **User-visible behavior** — role/label/name queries. Interact with `@testing-library/user-event` ([jest-rtl](references/jest-rtl.md)).
3. **Mock at the network** — MSW. Do not mock `useQuery` or the whole data layer ([msw](references/msw.md), [react-query-testing](references/react-query-testing.md)).
4. **Binding SSOT** — test command, wrapper, MSW path, E2E storage state, jest-axe flag.
5. **Stable CI** — `retry: false` on test QueryClient. `server.resetHandlers()`. No order-dependent suites ([flaky-and-ci](references/flaky-and-ci.md)).

## Read by task

| Situation | Read |
| --------- | ---- |
| Unit vs integration vs E2E | [test-levels](references/test-levels.md) |
| RTL queries, user-event, async | [jest-rtl](references/jest-rtl.md) |
| Handlers, errors, dev+test parity | [msw](references/msw.md) |
| Provider wrapper, render helper | [test-utils-and-providers](references/test-utils-and-providers.md) |
| Loading, cache, mutations | [react-query-testing](references/react-query-testing.md) |
| Factories, fixtures | [fixtures-and-data-builders](references/fixtures-and-data-builders.md) |
| Create/edit/submit | [forms-and-mutations](references/forms-and-mutations.md) |
| jest-axe, keyboard/a11y smoke | [accessibility-testing](references/accessibility-testing.md) |
| File placement, test names | [colocation-and-naming](references/colocation-and-naming.md) |
| Playwright scope, auth setup | [e2e-scope](references/e2e-scope.md) |
| Flakes, timing, CI | [flaky-and-ci](references/flaky-and-ci.md) |
| Screenshot baselines, theme/token diffs, Storybook visual checks | [visual-regression](references/visual-regression.md) |
| Binding fields | [project-binding-schema](references/project-binding-schema.md) |

## Workflow

```
Resolve binding → pick level (test-levels) → colocate spec →
use render helper + MSW → assert user-observable outcomes →
binding test command (an Nx target only when the repo has Nx)
```

| Step | Action |
| ---- | ------ |
| 0 | Binding: `test` command, `render` helper path, MSW init |
| 1 | Choose level — default **integration** for screens; **unit** for pure `lib/` or `domain/` |
| 2 | Add/update handlers to match **API types** |
| 3 | Write failing test → implement → [verify-matrix](../fe-kit/references/verify-matrix.md) |
| 4 | E2E only when matrix or product risk requires ([e2e-scope](references/e2e-scope.md)) |

## Cross-skill

| Topic | Skill |
| ----- | ----- |
| Spec file names | `@fe-naming` |
| Query hooks | `next-app`: beside the screen or in `lib/`. Enterprise slices: `data/` — `@fe-architecture` [server-state](../fe-architecture/references/server-state.md) |
| Submit/pending/disabled submit | `@fe-forms` + [forms-validation-ux](../fe-ui/references/forms-validation-ux.md) |
| Permission-denied UI | `@fe-ui` [permissions-ux](../fe-ui/references/permissions-ux.md) |
| Security HTML cases | `@fe-security` [xss-and-html](../fe-security/references/xss-and-html.md) |
| Flag on/off | `@fe-flags` [testing-flags](../fe-flags/references/testing-flags.md) |
| Error / retry UI | `@fe-errors` |
| Session/idle/multi-tab cases | `@fe-session` [testing](../fe-session/references/testing.md) |
| Focused Nx test | `@fe-architecture` [nx-and-mf](../fe-architecture/references/nx-and-mf.md) |

## Out of scope

Load/perf testing (`@fe-performance`), API-owned contract tests, mobile native. Visual regression is opt-in: only when the binding defines a visual command and baseline store ([visual-regression](references/visual-regression.md)).

## External SSOT

| Topic | Link |
| ----- | ---- |
| RTL queries | [Testing Library priority](https://testing-library.com/docs/queries/about/#priority) |
| user-event | [async APIs](https://testing-library.com/docs/user-event/intro) |
| MSW | [MSW docs](https://mswjs.io/docs/) |
| Testing Trophy | [Kent C. Dodds](https://kentcdodds.com/blog/static-vs-unit-vs-integration-vs-e2e-tests) |
| Playwright auth | [storageState setup](https://playwright.dev/docs/auth) |
