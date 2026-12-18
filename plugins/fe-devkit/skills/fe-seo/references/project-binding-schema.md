# Project binding schema (`fe-seo`)

Repository file: section in `.cursor/skills/project-binding.md` or skill split path.

## Required fields

| Field | Content |
| ----- | ------- |
| **Site URL env** | Env var feeding `metadataBase` and absolute URLs, per environment |
| **Production flag** | Env var that switches `robots.ts` between allow (production) and disallow (everything else) |
| **Indexable routes** | Route groups or paths that are indexed; everything else `noindex` |
| **Sitemap source** | Where `sitemap.ts` reads URLs (content folder, CMS, route list) |
| **Locale URLs** | Single locale, or prefix pattern and `x-default` target |
| **OG image approach** | Static default, generated per page type, or both; font files used by `ImageResponse` |

## Optional fields

| Field | Content |
| ----- | ------- |
| **Structured data types** | Types used and where their builders live |
| **AI crawler policy** | Which AI user agents are allowed or blocked; `llms.txt` yes/no |
| **Redirect map** | File or config holding migration redirects |
| **Search Console** | Verification method (DNS, meta) and owner |
| **SEO checks** | E2E spec path, Lighthouse CI command and budgets |

## Example snippet

```markdown
## SEO (`fe-seo`)

| Field | Value |
| ----- | ----- |
| Site URL env | `SITE_URL` (prod `https://acme.dev`, previews `VERCEL_URL`) |
| Production flag | `VERCEL_ENV === 'production'` |
| Indexable routes | `app/(site)/**` except `/signup/thanks`; `(console)` sends `noindex` |
| Sitemap source | `content/blog/*.mdx` + route registry in `modules/marketing/lib/site-routes.ts` |
| Locale URLs | English only; plan `/[locale]` prefix with `x-default` → `/` |
| OG images | `app/opengraph-image.png` default; generated for blog and docs |
| Structured data | Organization (root layout), BreadcrumbList, BlogPosting builder in `modules/blog/lib/json-ld.ts` |
| AI crawler policy | Allow all; no `llms.txt` on the site, docs app publishes one |
| SEO checks | `e2e/seo.spec.ts`; `bun run lhci` |
```
