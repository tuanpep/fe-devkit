# SEO verification

Check the server output, not the browser DOM: crawlers and link previews read the HTML the server sends.

## In CI

| Check | How |
| ----- | --- |
| Metadata per page type | Playwright request (no JS) or `page.goto` + `locator('head …')` on a production build |
| Status codes | Unknown slug → 404; moved URLs → 308 to the final URL in one hop |
| robots / sitemap | Fetch `/robots.txt` and `/sitemap.xml`; sitemap URLs all return 200 and are canonical |
| Structured data | Script exists, `JSON.parse` succeeds, required fields present; unit tests on builder functions |
| No `noindex` leak | Indexable pages lack `noindex`; console and preview pages have it |
| Lighthouse SEO + a11y | Lighthouse CI on S1, S4, one S6, one S7 at mobile settings (`@fe-performance` budgets) |
| Links | Internal link checker on the built site (no 404s, no redirect chains) |

```ts
// e2e/seo.spec.ts
import { test, expect } from '@playwright/test';

const pages = ['/', '/pricing', '/blog/hello-world'];

for (const path of pages) {
  test(`metadata ${path}`, async ({ request }) => {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    const html = await res.text();
    expect(html).toMatch(/<title>[^<]{10,70}<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]{50,}"/);
    expect(html).toMatch(new RegExp(`<link rel="canonical" href="https?://[^"]+${path === '/' ? '/?' : path}"`));
    expect(html).toMatch(/<meta property="og:image" content="https?:\/\//);
    expect(html).not.toMatch(/name="robots" content="[^"]*noindex/);
  });
}

test('unknown page is a real 404', async ({ request }) => {
  expect((await request.get('/this-does-not-exist')).status()).toBe(404);
});
```

Adapt selectors to the installed Next version's output; keep checks on the presence and shape of tags, not exact copy.

## Before launch or migration

- [ ] Production `robots.txt` allows crawling; staging blocks it and is behind auth
- [ ] Sitemap submitted in Search Console; property verified for the production host
- [ ] Old URLs redirect (308) to new ones; redirect map tested
- [ ] Canonicals use the production host (check `metadataBase` env in production)
- [ ] Social cards previewed on at least two platforms
- [ ] Rich Results Test passes for each structured data type used
- [ ] hreflang validated for each locale pair
- [ ] CWV at p75 mobile within budget (`@fe-performance`)

## After launch

- Search Console: coverage (indexed vs excluded with reasons), enhancements, Core Web Vitals, and generative AI performance reports.
- Watch for spikes in 404s and soft 404s after deploys.
- Re-check cards and structured data when templates change.

## Commands

Use the binding's E2E and Lighthouse commands ([project-binding-schema](project-binding-schema.md)). Missing command: report it; do not invent one.
