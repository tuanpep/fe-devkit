# Images and media

Images on a public site prove claims (product screenshots, real customers) and carry the LCP. Decide what each image is for, then implement it so it is sharp, sized, and fast.

Sources: Next.js 16 `next/image` API reference (`node_modules/next/dist/docs/` at the installed version), [web.dev Learn Images](https://web.dev/learn/images), WCAG 2.2 (1.1.1, 1.2.x, 2.2.2).

## Choose the image

| Purpose | Prefer | Avoid |
| ------- | ------ | ----- |
| Show the product | Real UI screenshot, cropped to the point, realistic data | Fake dashboards, lorem ipsum |
| Explain a flow | Simple diagram or annotated screenshot | Dense infographic as an image of text |
| Build trust | Real customer photos and logos (with permission) | Generic stock people |
| Set tone | One illustration style across the site | Mixed clip-art styles |
| Show motion | Short muted loop (≤ 10s) or a poster + play button | Autoplaying video with sound |

Each image needs a reason. If removing it loses no information or proof, remove it.

## Product screenshots

- Capture at 2× and export at the display size × 2; crop to the relevant region; add callouts in the image only if they are also in text nearby.
- Use a consistent frame (browser chrome or none) and the same theme (light or dark) as the surrounding section.
- Keep them current: an outdated UI screenshot is a trust problem. Store sources so they can be regenerated (e.g. Playwright screenshots of a seeded demo).
- For UI that should be readable or copyable (code, config), use real HTML, not an image.

## Formats

| Content | Format |
| ------- | ------ |
| Photos, screenshots | AVIF / WebP served by the optimizer from a PNG/JPEG source |
| Logos, icons, simple diagrams | SVG (inline for icons that inherit color; `img` for logos) |
| Animations | MP4/WebM video, not GIF |
| Social cards | Generated per page (`@fe-seo` [social-cards](../../fe-seo/references/social-cards.md)) |

## `next/image` rules (Next.js 16)

Read the installed version's docs before using props; these rules follow Next.js 16.

| Rule | Detail |
| ---- | ------ |
| Always sized | Static import (width/height inferred) or explicit `width`/`height`; with `fill`, the parent has a size and position |
| `sizes` | Required with `fill` or any CSS-responsive image. Without it the browser assumes `100vw` and downloads too much. Example: `sizes="(min-width: 1024px) 50vw, 100vw"` |
| LCP image | One per page. Use `loading="eager"` or `fetchPriority="high"`; `preload` only when there is exactly one LCP candidate and neither of those is set. `priority` is deprecated since Next.js 16 |
| Everything else | Default lazy loading; do not mark several images eager |
| Placeholder | `placeholder="blur"` for large photos (automatic for static imports; remote images need a tiny `blurDataURL`, ≤ 10px). Skip for screenshots with flat UI |
| Quality | `images.qualities` is an allowlist (default `[75]`) in Next.js 16; a `quality` prop not in the list snaps to the closest value |
| Remote images | Only through `images.remotePatterns` with protocol, host, and pathname set (no broad wildcards); `images.domains` is deprecated |
| Local images | Restrict optimized paths with `images.localPatterns` when the app serves user content |
| Events | `onLoad`, not the deprecated `onLoadingComplete` |
| Theme variants | Light/dark image pairs: both are rendered and hidden by CSS, so use `fetchPriority="high"` instead of `preload` or `eager` (both would load) |

## Art direction

- Different crop for mobile vs desktop: `<picture>` with `media` sources, or `getImageProps()` from `next/image` to build one `<picture>`; only the matching source downloads.
- Do not hide an image with `display: none` on mobile and show another; both may download.
- Hero visuals on mobile: crop tighter around the subject; keep text out of images.

## Alt text

| Image role | Alt |
| ---------- | --- |
| Informative (screenshot proving a claim) | What it shows that matters: "Run trace listing three tool calls and a 1.2s total" |
| Functional (image link or button) | The destination or action: "Acme home" |
| Decorative (background, flourish) | `alt=""` |
| Complex (diagram, chart) | Short alt + full description in nearby text or a details element |
| Logo strip | Company name per logo |
| Text in image | The same text (and avoid text in images) |

Alt text is written in the page locale and lives in the message catalog with the rest of the copy (`@fe-i18n`).

## Video

| Rule | Detail |
| ---- | ------ |
| Autoplay | Only muted, short, looping, decorative or demo loops; with `playsInline`; a visible pause button (WCAG 2.2.2); none under `prefers-reduced-motion` |
| Loading | `preload="none"` or `metadata` plus a poster image; lazy-load below the fold |
| Captions | Required for speech (WCAG 1.2.2); transcript for long videos |
| Third-party players | Click-to-load facade (poster + play) instead of embedding the player on page load; consent rules for tracking players (`@fe-security` [third-party-and-embeds](../../fe-security/references/third-party-and-embeds.md)) |
| Size | Reserve space with `aspect-ratio` so the player does not shift layout |

## Illustration and icons

- One illustration style and one icon set; icons in text are decorative (`aria-hidden`) unless standalone, then labelled.
- SVG illustrations optimized (SVGO) and sized; inline only when they need theming or animation.
- Empty, 404, and error pages may use a small illustration; it never replaces the message.

## Performance budget

- Hero image ≤ ~200KB at its largest rendered size after optimization; total images above the fold ≤ ~400KB on mobile.
- LCP and CLS targets and diagnosis: `@fe-performance` [optimize-lcp](../../fe-performance/references/optimize-lcp.md), [optimize-cls](../../fe-performance/references/optimize-cls.md).

## Checklist

- [ ] Each image proves or explains something
- [ ] All images sized; `sizes` set for responsive images
- [ ] Exactly one eager / high-priority LCP image
- [ ] `remotePatterns` scoped; no `domains`, no `priority`
- [ ] Alt text by role; decorative images `alt=""`
- [ ] Video muted if autoplaying, pausable, captioned, facade for third-party players
- [ ] Screenshots current and reproducible

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| Raw `<img>` without dimensions | `next/image` or explicit width/height |
| Several `priority`/eager images | One LCP image |
| Text baked into hero images | Live HTML text over or beside the image |
| GIF demos | Muted MP4/WebM loop with poster |
| YouTube iframe on page load | Click-to-load facade |
| `alt="image"` or file names | Alt by role |
