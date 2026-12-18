# Site page types (S1–S9)

Pick one per page before layout. Console pages use `@fe-ui` P1–P8; a page is never both. Sections are defined in [section-patterns](section-patterns.md). Metadata per type: `@fe-seo` [metadata](../../fe-seo/references/metadata.md).

| ID | Type | Visitor job | Primary CTA | Typical source |
| -- | ---- | ----------- | ----------- | -------------- |
| S1 | Home | Understand what this is and where to go | Start free / Book demo | Direct, brand search |
| S2 | Landing (campaign) | Act on one offer they clicked | The one offer | Ad, email, partner link |
| S3 | Feature / use case / solution | See if it solves my problem | Start free | Search, home |
| S4 | Pricing | Pick a plan, know the cost | Plan CTA | Home, search "X pricing" |
| S5 | Content index (blog, changelog, customers) | Find something worth reading | Open an item | Nav, search |
| S6 | Article (post, case study, changelog entry) | Read and learn | Related next step (subscribe, try) | Search, social |
| S7 | Docs | Get a task done with the product | Next doc / copy code | Search, product |
| S8 | Conversion form (signup, demo, contact, waitlist) | Finish the action | Submit | Any CTA |
| S9 | Utility (legal, 404, status, thank-you) | Find a fact or recover | Back to a useful page | Footer, error |

## S1 Home

Section order (stop when the story is told; 5–8 sections):

1. Hero: what it is, for whom, one CTA plus one secondary (e.g. "See how it works")
2. Proof strip: customer logos or a metric (only real ones)
3. Problem → outcome: 2–3 outcomes, each with a product visual
4. How it works: 3 steps
5. Feature highlights linking to S3 pages
6. Testimonial or case study teaser
7. Pricing teaser or "free to start" line linking to S4
8. Final CTA band
9. Footer

Rules: the home page routes; it does not explain every feature. Each feature block links to its S3 page.

## S2 Landing (campaign)

- One offer, one CTA, repeated (hero, middle, end). Message matches the ad or email that sent the visitor, word for word in the headline.
- Header reduced to logo (links home) plus the CTA; no full nav, no footer link farm. Legal links stay.
- Form inline in the hero when short (≤ 4 fields); otherwise CTA → S8.
- Usually `noindex` when it duplicates S3 content (`@fe-seo`).

## S3 Feature / use case / solution

1. Hero naming the job ("Ship support agents that cite sources")
2. Before/after or outcome with a real screenshot
3. 3–5 capabilities, each with a visual
4. Proof specific to this use case
5. Related integrations or templates
6. FAQ (objections for this use case)
7. CTA band

One S3 per search intent. Do not make one page rank for several unrelated problems.

## S4 Pricing

- Plans side by side (2–4). Recommended plan marked in text, not only color.
- Price, billing period, and currency visible; annual/monthly toggle shows both amounts or the saving.
- Each plan: who it is for (one line), top 4–6 included items, CTA.
- Full comparison table below, grouped by capability, sticky plan header on scroll.
- FAQ on billing, limits, trials, cancellation, taxes.
- Enterprise tier may say "Contact sales" but still lists what it adds.
- Details: [conversion-ux](conversion-ux.md) § Pricing.

## S5 Content index

- Newest or featured first; filter by tag or category; search when > ~50 items.
- Card: title, one-line summary, date, reading time, optional image. Whole card clickable, one link target.
- Pagination with real URLs (`?page=2` or `/page/2`) so pages are crawlable (`@fe-seo` [crawl-and-index](../../fe-seo/references/crawl-and-index.md)). "Load more" must still update the URL.
- Changelog: entries by date, each with a permalink and a type label (New, Improved, Fixed).

## S6 Article

- Title, author, published and updated dates, reading time.
- Body at reading measure ([reading-typography](reading-typography.md)); headings every 3–5 paragraphs; table of contents for > 1500 words (sticky on wide screens).
- Code blocks with copy button; images with captions; pull quotes sparingly.
- End: author bio, related posts (3), one relevant CTA. No pop-up mid-read.
- Case study: customer, problem, solution, measured result, quote; result numbers in the hero.

## S7 Docs

```text
+-------------------------------------------------+
| Header: logo · Docs · search (⌘K) · version · CTA |
+----------+------------------------------+-------+
| Sidebar  | Breadcrumb                   | On    |
| sections | Title + one-line purpose     | this  |
| (tree)   | Body at reading measure      | page  |
|          | Prev / Next                  | (TOC) |
+----------+------------------------------+-------+
```

- Sidebar tree collapses into a drawer on mobile; current page highlighted and scrolled into view.
- Every page: purpose line, prerequisites, steps, expected result, next step.
- Code: language label, copy button, tabs for package managers or languages that remember the choice.
- Search is the main navigation; index headings, not only titles.
- Versioned docs show the version and link to latest. "Edit this page" and "Was this helpful?" are optional.
- Docs UI is the one public surface where density can be higher; still follow measure and contrast.

## S8 Conversion form

- One column; only fields needed now; social or SSO sign-up first if offered.
- Say what happens next above the submit ("We'll email you a link").
- Trust next to the button: "No credit card", privacy link, response time for demos.
- Thank-you state (S9) confirms, sets expectation, and offers one next step.
- Form UX rules: `@fe-ui` [forms-validation-ux](../../fe-ui/references/forms-validation-ux.md); friction rules: [conversion-ux](conversion-ux.md) § Forms.

## S9 Utility

| Page | Rules |
| ---- | ----- |
| 404 | Plain message, search box, links to home, docs, and popular pages. Status 404, not a 200 page that says "not found" (`@fe-seo`) |
| 500 / offline | Apology, retry, status page link |
| Legal (terms, privacy, DPA) | Reading measure, table of contents, last-updated date, stable anchors per section |
| Status | Current state in text and color, incident history |
| Thank-you | Confirmation, what happens next, one next step; `noindex` |

## Choosing between types

| Signal | Use |
| ------ | --- |
| Visitor came from an ad with one offer | S2 |
| Page should rank for "how to X with Y" | S3 or S6, not S2 |
| Visitor is evaluating cost | S4, link from every CTA band |
| Signed-in user doing work | Console (`@fe-ui`), not a site page |
| Explaining an API or SDK step | S7, not a blog post |

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| Home page that lists every feature in full | Highlights linking to S3 |
| Landing page with full nav and footer | Logo + CTA header |
| Blog post with no date | Published and updated dates |
| Docs in a blog layout | S7 sidebar, search, prev/next |
| Console sidebar or data table on a marketing page | Site sections |
| Soft 404 (200 status) | Real 404 status |
