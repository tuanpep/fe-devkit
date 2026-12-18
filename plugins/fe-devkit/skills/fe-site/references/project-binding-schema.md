# Project binding schema (`fe-site`)

Repository file: section in `.cursor/skills/project-binding.md` or skill split path.

## Required fields

| Field | Content |
| ----- | ------- |
| **Site location** | Route group in the console app (`app/(site)/`) or a separate app path; `none` when the repo has no public pages |
| **Page types shipped** | Which of S1–S9 exist, with their routes |
| **Content source** | Message catalog, MDX folder, or CMS (name, preview mode, revalidation webhook) |
| **Primary CTA** | Label and destination (signup URL, demo booking tool) |
| **Locale routing** | Single locale, or URL prefix pattern for public pages |
| **Consent manager** | Tool or in-house component; which scripts wait for consent |

## Optional fields

| Field | Content |
| ----- | ------- |
| **Type scale tokens** | Display and reading sizes added to the shared tokens |
| **Breakpoints** | Token names and widths if they differ from the kit defaults |
| **Image sources** | `remotePatterns` hosts, screenshot generation script |
| **Form backends** | Where signup, demo, contact, newsletter submit (Server Action, CRM, marketing tool) |
| **Experiment tool** | Flag or A/B service used for site tests (`@fe-flags`) |
| **Docs** | In-app S7, separate docs app, or external docs framework |

## Example snippet

```markdown
## Public site (`fe-site`)

| Field | Value |
| ----- | ----- |
| Site location | `app/(site)/` in the console app |
| Page types | S1 `/`, S3 `/product/*`, S4 `/pricing`, S5/S6 `/blog`, S8 `/signup`, S9 `/legal/*` |
| Content source | `messages/<locale>.json` (`marketing.*`, `pricing.*`); blog MDX in `content/blog/` |
| Primary CTA | "Start building free" → `/signup` |
| Locale routing | English only; add `app/(site)/[locale]/` before a second locale |
| Consent manager | `app/(site)/_components/consent-banner.tsx`; analytics loads after accept |
| Form backends | Signup → console auth; demo → Server Action posting to CRM |
| Docs | Separate `apps/docs` |
```
