# When to add a module

Create `modules/<feature>/` only when all three are true:

1. The feature has its own record type or workflow in `lib/`.
2. It has a list, detail, form, or studio route (often more than one).
3. It needs its own copy namespace in every shipped locale file.

Otherwise colocate the UI in the parent feature or in `modules/ui/`.

Do not split one record across modules. Do not merge two records just because one screen links to the other. Compose them from `app/` or pass plain props.

Factory nouns for this console: `workspaces`, `agents`, `tools`, `knowledge`, `runs`, `evals` ([principles](principles.md)). The studio panes (canvas, inspector, chat, run dock) are components of `agents`, not their own modules.

## Checklist

```text
- [ ] placement decision tree
- [ ] thin app page + module screen
- [ ] import matrix (feature does not import feature)
- [ ] keys in every shipped locale
- [ ] one write door
- [ ] binding check command
```

A second deployable app or a shared package is an architecture change. Read `@fe-architecture` [nx-and-mf](../../fe-architecture/references/nx-and-mf.md) and the repo binding before adding `packages/` or Nx. Do not introduce them to place a screen.
