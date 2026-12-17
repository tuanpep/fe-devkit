# Routes and feature shape

[placement](placement.md). [principles](principles.md). Stack: layout → page → one module screen.

## Routes

- `(auth)` and `(console)` are shells, not features. One root `app/layout.tsx` wraps both. Add another group only for another shell.
- The studio is `app/(console)/agents/[agentId]/page.tsx`. Canvas, inspector, and run dock are regions of that page, not route groups or parallel slots. Node, run, and mode are search params.
- A page owns params and Suspense. It renders one screen from `modules/`. No `page-client.tsx`.

```tsx
export default function Page({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  return (
    <Suspense fallback={<FeatureSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  return <FeatureScreen projectId={projectId} />;
}
```

`FeatureScreen` and `FeatureSkeleton` live in that feature's `components/`. Names above are examples. On Next.js 16+, `params` is a Promise; await it in the server child. On an older App Router, follow `node_modules/next/dist/docs/`. Invalid ids that siblings treat as missing call `notFound()` before paint.

## Errors

| Expected (validation, 404, forbidden) | Unexpected bugs |
| --- | --- |
| Return values, `notFound()`, inline UI | `error.tsx`, `global-error.tsx` |

Server Actions return expected failures. They do not throw them. Event-handler errors are not caught by an error boundary.

Empty states: one short line and one next action. Do not explain controls that are already on the screen.

## Feature folder

```text
modules/<feature>/
  components/    *-list.tsx, *-detail.tsx, *-form.tsx, *-skeleton.tsx
  lib/           schema.ts, search-params.ts, fixtures
  actions.ts     server writes only
```

Loading UI stays beside the screen. Move a skeleton to `modules/ui/components/` only when a second feature uses the same one.

## Studio route

The page still awaits `agentId` and renders one screen. That screen is the client island. Regions and graph/chat modes: `@fe-ui` P8 in [page-templates](../../fe-ui/references/page-templates.md).

```text
modules/agents/
  components/    catalog screens, workspace island, canvas, inspector, run dock, chat
  lib/           schema.ts, search-params.ts, editor-session.ts
  actions.ts     save draft, publish, fork, start or cancel a run
```

`runs` owns the settled trace list. The open buffer stays in the agents island until the run settles.

## When a feature grows

| Signal | Action |
| --- | --- |
| Second pure job | New file in the same `lib/` |
| Hook used by one component | Keep it beside that component |
| Hook used by two components in the feature | `lib/` — still no `hooks/` folder |
| Two screens for one URL | `components/views/` |
| Network or persistence | `actions.ts`; pure rules stay in `lib/` |
| Shared control needs a feature type | Move the control into the feature |

Kebab-case files. PascalCase component exports.
