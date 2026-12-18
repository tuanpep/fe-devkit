# External standards → this kit

Use when a repo already follows Bulletproof React, Feature-Sliced Design (FSD), or another OSS layout. Map the idea through [project-binding](project-binding.md); do not copy folder trees literally. Defaults below apply unless module `AGENTS.md` overrides.

## Convergent model

- **Thin composition root.** The app route table merges modules; screens live outside bootstrap.
- **Feature = capability.** Optional inner `api|data|domain|ui`. Not everything is a feature: [feature-boundaries](feature-boundaries.md).
- **Acyclic graph.** Pick one cross-feature policy:

| Policy | Rule |
| ------ | ---- |
| Strict | No feature → feature; compose in module |
| Public API (default) | `index.ts` only between slices; direct imports inside a slice |
| Facade | Narrow exports for hot shared aggregates |

- **Second consumer → workspace lib.** Promote only when a second slice needs it.
- **Server state.** Query keys include every `queryFn` input; `queryOptions` in `data/queries.ts`; no server rows mirrored in `useState` ([server-state](server-state.md)).
- **Delivery.** Route = chunk entry (lazy `ui/*Page`, [code-splitting](code-splitting.md)). Prefer layer-ordered PRs: api → data → domain → ui.

## Side by side

| Idea | Bulletproof React | FSD | fe-architecture |
| ---- | ----------------- | --- | --------------- |
| Feature folder | `features/x` with api, components, hooks | `features/` slice with ui, api, model | `features/<slice>/{api,data,domain,ui}` |
| Shared UI | `components/`, `lib/` | `shared/ui` | Module `ui/<role>/` + workspace libs |
| App bootstrap | App + routes | `app/` layer | App shell + module `index.ts` |
| Entities | Ad hoc `types/` | `entities/` layer | `domain/` per feature; promote to lib when shared |
| Cross-feature import | `features/x` index | Lower layers only | `index.ts` across slices |
| API calls | Hooks in `features/x/api` | `api` segment | `api/` is wire only; hooks in `data/` |

## Teams already on FSD

| FSD | Map to kit |
| --- | ---------- |
| `pages` | `ui/*Page` + module `routing/` |
| `widgets` | Large `ui/` subtree, or module `ui/` when ≥ 2 features use it |
| `features` | `features/<slice>/` |
| `entities` | `domain/` + shared lib; no mandatory global folder |
| `shared` | Workspace libs + design system |

Steiger / FSD lint is optional; the kit's import rule is in [mental-model](mental-model.md).

## Teams already on Bulletproof React

| BPR | Kit adjustment |
| --- | -------------- |
| `components/` per feature | Prefer `ui/`; split tables and forms into files |
| `hooks/` folder | Fold into `data/` or `ui/use*.ts` |
| Root `types.ts` | `domain/types.ts` or entity subfolders |

## Sources

| Source | Feature unit | Refs |
| ------ | ------------ | ---- |
| [Cal.com](https://github.com/calcom/cal.com) | `packages/features/<domain>/` | [AGENTS.md](https://github.com/calcom/cal.com/blob/main/AGENTS.md) |
| [Nx](https://nx.dev) | Tagged `libs` | [Folder structure](https://nx.dev/docs/kb/folder-structure) |
| [Bulletproof React](https://github.com/alan2207/bulletproof-react) | `src/features/` | [project-structure](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md) |
| [FSD](https://feature-sliced.design) | Layers | [Layers](https://feature-sliced.design/docs/reference/layers) |
| [TkDodo](https://tkdodo.eu/blog/practical-react-query) | Query in feature | Practical React Query |
