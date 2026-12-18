# AI search features

How public pages show up in Google AI Overviews / AI Mode and other AI answer engines, and how to control use of the content. Primary source: Google's [Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (May 2026).

## Google's position (May 2026)

AI Overviews and AI Mode use Google's core ranking and quality systems, so normal SEO applies. Google treats "AEO" and "GEO" as SEO.

| Do | Detail |
| -- | ------ |
| Original, useful content | A real point of view, accurate and current facts, clear organization, good images and video |
| Sound technical basics | Crawlable HTML, semantic markup, JavaScript SEO basics, good page experience, little duplicate content ([crawl-and-index](crawl-and-index.md)) |
| Business data where it applies | Merchant Center, Business Profile |
| Measure | Search Console generative AI performance reports |
| Control use | Google's gen-AI controls (below) |

| Not needed (per the guide) | Note |
| -------------------------- | ---- |
| `llms.txt`, "AI text files", special Markdown or markup | Google Search does not use them; they neither help nor hurt there |
| Chunking content into small pieces | No ideal page length |
| Rewriting content for AI systems | Write for people |
| Chasing inauthentic mentions | No benefit |
| Extra structured data for AI | No special schema needed; structured data still matters for rich results ([structured-data](structured-data.md)) |

## `llms.txt`

- Not a Google Search signal. Other AI tools and coding agents may read it, and some developer-docs sites publish one.
- Reasonable for S7 docs sites that want agents to find the main pages (a short index of doc URLs); not worth maintaining for a marketing site.
- If published, generate it from the same content source as the sitemap so it does not drift. Record the decision in the binding.

## Writing pages that answer well

These help people and therefore search and AI features:

- Answer the page's main question near the top in a sentence or two, then go deeper.
- Clear headings that match the questions people ask; definitions, steps, and comparisons in lists or tables.
- Concrete facts: numbers, versions, dates, limits, prices; keep them current and dated.
- Authorship and dates on articles; an about and security page that establishes who stands behind the product.
- Product docs that are complete and public get cited by AI tools for "how do I…" questions.

## Controls

| Goal | Control |
| ---- | ------- |
| Stay in Google Search, opt out of training Gemini models | `User-agent: Google-Extended` disallow in robots.txt (does not affect Search or AI Overviews eligibility) |
| Limit snippets shown in Search features | `nosnippet`, `max-snippet`, `data-nosnippet` on elements |
| Block other AI crawlers | Their documented user agents in robots.txt (e.g. `GPTBot`, `ClaudeBot`, `PerplexityBot`, `CCBot`); check each vendor's docs for current names and whether they also power search answers |
| Keep a page out entirely | `noindex` + auth for private content |

Blocking an AI vendor's search crawler also removes the site from that vendor's answers. Decide per vendor with the product owner and record it in the binding.

```ts
// app/robots.ts (fragment)
rules: [
  { userAgent: '*', allow: '/' },
  { userAgent: 'Google-Extended', disallow: '/' },   // only if the binding says so
],
```

## Checklist

- [ ] No pages or files created only for "AI optimization"
- [ ] Main answer early; headings match questions; facts dated
- [ ] AI crawler policy decided and recorded in the binding
- [ ] `llms.txt` only for docs, generated from the content source
