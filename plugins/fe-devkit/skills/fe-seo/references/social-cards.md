# Social cards (Open Graph and Twitter)

The card a link shows in Slack, LinkedIn, X, iMessage, or search features. Defined with the Metadata API `openGraph` / `twitter` fields and the `opengraph-image` / `twitter-image` file conventions.

## Fields

| Field | Rule |
| ----- | ---- |
| `og:title` | Page title without the brand suffix, or a share-specific title; ≤ ~60 characters |
| `og:description` | One sentence; ≤ ~110 characters to avoid truncation |
| `og:image` | 1200×630 PNG/JPEG, < ~1MB (some platforms reject larger), important content inside the central safe area |
| `og:image:alt` | Describes the image (`alt` in the file convention or field) |
| `og:url` | Canonical URL (Next fills from `metadataBase` + canonical when set) |
| `og:type` | `website` default; `article` for S6 with `publishedTime` / `modifiedTime` |
| `og:locale` | Page locale; `alternateLocale` for translations |
| `twitter:card` | `summary_large_image` |

X falls back to Open Graph for title, description, and image; set `twitter` only for the card type and handles.

## File conventions

```text
app/
├─ opengraph-image.png              default for the whole app
├─ (site)/blog/[slug]/
│  ├─ page.tsx
│  └─ opengraph-image.tsx           generated per post
```

- A static `opengraph-image.(png|jpg)` (and optional `opengraph-image.alt.txt`) applies to its segment and below.
- A code file generates the image with `ImageResponse` from `next/og`. It supports flexbox and a subset of CSS; custom fonts are loaded as data. Output is cached by default (static unless it reads dynamic data).
- `twitter-image` works the same way; omit it to reuse the OG image.

```tsx
// app/(site)/blog/[slug]/opengraph-image.tsx
import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Acme blog';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;            // Promise in Next 16; check installed docs
  const post = await getPost(slug);
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: 64, background: '#0b0d12', color: '#f5f7fa' }}>
      <div style={{ fontSize: 28, opacity: 0.8 }}>Acme · Blog</div>
      <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>{post?.title}</div>
    </div>,
    size,
  );
}
```

Colors and fonts come from the design tokens (`@fe-tokens`), duplicated as literals only inside the image file because `ImageResponse` cannot read CSS variables.

## Design

- One template per page type (default, article, docs, feature); brand mark, page title, optional category; no paragraphs.
- Title text ≥ ~48px so it reads at thumbnail size; high contrast; works on light and dark chat themes.
- Do not reuse the hero image cropped badly; design for 1.91:1.
- No text near the edges (platforms crop and round corners).

## Verification

- Inspect `<head>` in the server HTML for `og:*` and `twitter:*` tags with absolute URLs.
- Fetch the image URL directly: 200, correct size and type.
- Preview with platform tools (LinkedIn Post Inspector, a Slack DM to yourself) after deploy; platforms cache cards, so use their refresh tools after changes.
- Playwright check in [verification](verification.md).

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| One generic card for every page | Generated per page type |
| Relative `og:image` URL with no `metadataBase` | `metadataBase` set in root layout |
| Logo-only square image | 1200×630 with page title |
| Tiny text or full sentences on the card | Large title only |
| Huge PNGs (> 1MB) | Optimized PNG/JPEG |
