# International SEO

How translated public pages are found in the right language. Translation workflow and formatting: `@fe-i18n`. Google: [Managing multi-regional and multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites), [Localized versions (hreflang)](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Locale must be in the URL

Search engines crawl without cookies and usually without `Accept-Language`. A page whose language depends on a cookie or header has one indexable version (whatever the crawler gets).

| Approach | Use |
| -------- | --- |
| Path prefix `/de/pricing` | Default for public pages; one domain, simple |
| Subdomain `de.example.com` | Separate teams or hosting per market |
| Country domains `example.de` | Strong country targeting, legal entities per country |
| Cookie / header only | Console only (`@fe-next` binding default); not for indexable pages |

Default locale: either unprefixed (`/pricing`) or prefixed (`/en/pricing`); pick one and redirect the other.

With `next-intl`, use its routing with a locale prefix for the site group (`localePrefix: 'as-needed'` or `'always'`), and keep cookie-based locale for the console. Record the split in the binding (`@fe-site` [placement-next](../../fe-site/references/placement-next.md) § Locales).

## Automatic redirects

- Do not auto-redirect by IP or `Accept-Language` on every request; crawlers and travelers end up locked out of versions.
- At most suggest a locale with a dismissible banner, or redirect only the bare root (`/`) once, remembering the choice.
- Every locale URL must be reachable directly.

## hreflang

Every translated page lists all its versions, including itself, plus `x-default`:

```tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: {
      canonical: `/${locale}/pricing`,
      languages: {
        en: '/en/pricing',
        de: '/de/pricing',
        'pt-BR': '/pt-br/pricing',
        'x-default': '/en/pricing',
      },
    },
  };
}
```

| Rule | Detail |
| ---- | ------ |
| Reciprocal | Each version lists all others; missing return links are ignored |
| Self canonical | Each locale canonicalizes to itself, never to the default language |
| Codes | ISO 639-1 language, optional ISO 3166-1 region (`en-GB`); not `en-UK` |
| Only real translations | Omit locales where the page is not translated (do not point to a fallback page in English) |
| `x-default` | The language picker or default-language page |
| Sitemaps | Alternatively declare alternates per URL in the sitemap; choose one method and keep it consistent |

Build the `languages` map from one helper fed by the list of shipped locales and the page's available translations.

## Content

- Translate the title, description, OG text, alt text, and structured data, not only the body.
- `<html lang>` matches the page locale; `dir="rtl"` for RTL locales (`@fe-i18n` [rtl-and-layout](../../fe-i18n/references/rtl-and-layout.md)).
- Localized slugs are optional; if used, hreflang maps them (`/de/preise` ↔ `/en/pricing`).
- Prices in the local currency only if you actually sell in it.
- Machine-translated pages without review are low quality; ship fewer locales, well.

## Checklist

- [ ] Public locales addressable by URL; no forced redirects
- [ ] hreflang reciprocal with self entry and `x-default`
- [ ] Canonical is self per locale
- [ ] Metadata and alt text translated
- [ ] `lang` / `dir` correct
