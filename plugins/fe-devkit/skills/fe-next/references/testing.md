# Testing

| Kind | Location |
| --- | --- |
| Component or screen | Colocated `*.test.tsx` |
| Pure `lib/` with no component | `__tests__/*.test.ts` or colocated `*.test.ts` — match the neighbors |
| End to end | `e2e/*.spec.ts` |
| RTL + providers | `@/test-utils/render` when that helper exists |

Runner for this profile is **Vitest** when `vitest` is installed (`vitest run` in CI, watch via the repo `test` script). Playwright is the E2E runner. Jest applies only when binding says Jest (`@fe-testing`).

## Conventions

- Assert behavior. Prefer `getByRole`.
- Mock at the repo's fetch helper or the route, not at `useQuery`.
- A test may import another feature's **fixtures**. It does not import that feature's components.
- Do not delete or skip a test to go green. Fix the code or the assertion.
- Do not update Playwright snapshots outside the CI environment that owns them.
- E2E stays out of the local `check` script unless binding includes it. Unit tests, typecheck, lint, i18n parity, and `build` belong in `check`.
