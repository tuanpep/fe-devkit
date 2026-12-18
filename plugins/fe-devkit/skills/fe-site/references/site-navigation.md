# Site navigation

Public-site navigation helps a stranger find the right page in one or two clicks. Console navigation (sidebar, workspace switcher) is `@fe-ui` [navigation-admin-ia](../../fe-ui/references/navigation-admin-ia.md); do not reuse it here.

## Information architecture

| Rule | Detail |
| ---- | ------ |
| Top-level items | 4–6: e.g. Product, Solutions, Pricing, Docs, Customers, Blog |
| Labels | Visitor words, not internal names ("Pricing", not "Plans & Packaging") |
| Depth | Any page reachable within 3 clicks from home |
| URLs | Readable, lowercase, hyphenated, stable; mirror the IA (`/product/evaluations`) |
| Ownership | One page per topic; no two pages competing for the same query (`@fe-seo`) |

Card-sort or check the IA against the top search queries and support questions before adding items.

## Header

```text
Mobile:   [Logo]                         [CTA] [☰]
Desktop:  [Logo]  Product▾ Solutions▾ Pricing Docs   [Sign in] [CTA]
```

| Element | Rule |
| ------- | ---- |
| Logo | Links home; accessible name is the product name |
| Primary CTA | Always visible, including on mobile next to the menu button |
| Sign in | Text link; secondary to the CTA |
| Height | ~56–64px mobile, ~64–80px desktop |
| Sticky | Optional. If sticky, keep it short, and hide-on-scroll-down / show-on-scroll-up on mobile; never cover focused content (WCAG 2.4.11) |
| Current page | Marked with `aria-current="page"` and a visible style |

## Dropdowns and mega menus

- Open on click (and on hover only as an addition on desktop with a delay); never hover-only.
- Disclosure pattern: a `button` with `aria-expanded` controlling a panel of links. Not `role="menu"` (that is for app menus).
- Escape closes and returns focus to the trigger; Tab moves through links; closing when focus leaves.
- Mega menu: 2–4 columns of grouped links, each link with a short description; optional featured item. Keep it under one screen height.

## Mobile menu

- Menu button with a visible label or `aria-label="Menu"` and `aria-expanded`.
- Full-screen or side sheet; top-level items as large rows (≥ 48px tall); sections expand in place (accordion), no nested sheets more than one level deep.
- CTA and Sign in at the top or pinned bottom of the sheet.
- Focus moves into the sheet on open, is contained while open, and returns to the button on close; page behind does not scroll.

## Footer

See [section-patterns](section-patterns.md) § Footer. It is the site map for people who scroll: every important page is linked from it.

## Breadcrumbs

- Use on S3, S6, S7 and any page 3+ levels deep. Not on home or S2.
- `nav aria-label="Breadcrumb"` with an ordered list; current page last and not a link.
- Pair with BreadcrumbList structured data (`@fe-seo` [structured-data](../../fe-seo/references/structured-data.md)).
- Mobile: show the parent only ("← Guides") when the full trail wraps.

## Docs navigation (S7)

| Element | Rule |
| ------- | ---- |
| Sidebar | Section tree; current page highlighted and expanded; collapses to a drawer below the desktop breakpoint |
| Search | `⌘K` / `/` shortcut and a visible field; results grouped by section with heading matches |
| On this page | TOC of H2/H3 with scroll-spy on wide screens; hidden or collapsible on mobile |
| Prev / next | Bottom of each page, following sidebar order |
| Version switcher | In the header or sidebar top when versions exist |

## Skip link and landmarks

- "Skip to content" as the first focusable element, visible on focus.
- Landmarks: one `header`, `nav` (labelled when several), `main`, `footer`.

## Language switcher

- In the footer (and header when the audience is multilingual); language names in their own language ("Deutsch").
- Switching goes to the same page in the other locale, not to that locale's home.
- Locales are URL-addressable on public pages (`@fe-seo` [international](../../fe-seo/references/international.md)).

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| Hover-only dropdowns | Click to open, hover as addition |
| Hamburger menu on desktop | Visible top-level items |
| CTA hidden inside the mobile menu | CTA beside the menu button |
| `role="menu"` for site links | Disclosure button + list of links |
| Sticky header + sticky banner + sticky CTA stack | One sticky element at most |
| Language switch that drops you on the home page | Same page in the other locale |
