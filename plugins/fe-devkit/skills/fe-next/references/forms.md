# Forms

[placement](placement.md). UX timing and copy: `@fe-ui` [forms-validation-ux](../../fe-ui/references/forms-validation-ux.md). Do not add a form library the repo does not already depend on.

## Where things live (`next-app`)

| Artifact | Path |
| --- | --- |
| Screen | `modules/<feature>/components/*-form.tsx` |
| Zod schema | `modules/<feature>/lib/schema.ts` |
| Submit | `modules/<feature>/actions.ts` re-parses the same schema |

Do not create `domain/`, `data/`, or `api/` folders for a `next-app` repo. Those layers belong to profile `enterprise-slices` (`@fe-architecture`, `@fe-forms`).

## Mantine + Zod

When `@mantine/form` and `zod` are installed:

- One `useForm` per screen.
- Zod 4 imports `zod/v4`. Older Zod imports `zod`.
- Use `mantine-form-zod-resolver` only when that package is already a dependency. The server action still validates. Client validation is UX, not the trust boundary.
- Expected validation errors come back as return values, not throws.

## React Hook Form

Use `@fe-forms` when binding sets the form library to React Hook Form. Keep the files in `components/` and `lib/` anyway — do not switch the repo to enterprise slice folders.

## Submit

Disable the primary action while the transition or mutation is pending. Map field errors onto the fields; keep a single root message for failures that are not field-specific.
