# Motion and transitions

Ant: [motion](https://ant.design/docs/spec/motion), [transition](https://ant.design/docs/spec/transition), [reaction](https://ant.design/docs/spec/reaction). Index: [ant-spec-index](ant-spec-index.md). Tokens: `@fe-tokens` [token-layers](../../fe-tokens/references/token-layers.md). States: [feedback-states](feedback-states.md).

Motion **orients** (where content came from or went) and **confirms** (the action registered). It never decorates. When in doubt, use none.

## Ant motion values

| Value | Meaning in the console |
| ----- | ---------------------- |
| **Natural** | Follows physical cause: a drawer slides from its edge, a row expands from itself |
| **Performant** | Short and cheap. Never delays the user's next action |

## Duration tokens

Use the three duration tokens. No literal milliseconds in features.

| Token | Typical value | Use |
| ----- | ------------- | --- |
| `motionDurationFast` | ~100ms | Hover, focus, toggle, checkbox, small color change |
| `motionDurationMid` | ~200ms | Collapse/expand, fade, tooltip, popover, tab indicator |
| `motionDurationSlow` | ~300ms | Modal, drawer, run dock open/close |

Page and route changes: instant. A skeleton replaces content; no slide between routes.

Exit is faster than enter (about two thirds). Larger travel distance may use the slower token; never exceed Slow.

## Named easings

Use named easing tokens only, no custom curves ([ant-design-comprehensive-guide](ant-design-comprehensive-guide.md)).

| Token | Use |
| ----- | --- |
| `motionEaseOut` | Elements entering (overlay in, row expand). Starts fast, settles |
| `motionEaseIn` | Elements leaving (overlay out) |
| `motionEaseInOut` | Elements moving or resizing in place (pane resize, indicator slide) |
| Linear | Progress bars and spinners only |

No spring, bounce, or overshoot easing on console surfaces.

## When to animate

| Animate | Skip |
| ------- | ---- |
| Overlay enter/exit (modal, drawer, popover) | List rows repainting on each filter keystroke |
| Expand/collapse a section or tree node | Every table cell update |
| Progress and in-flight status | Parallax, bouncing CTAs, background loops |
| New item inserted into a list (brief highlight) | Route transitions |
| Pane resize when collapsing the nav or run dock | Hover effects on large regions |

## Feedback timing

| Delay before result | Show |
| ------------------- | ---- |
| < 100ms | Nothing extra; the result is the feedback |
| 100ms – 1s | Pressed/pending state on the trigger (button spinner, disabled) |
| 1 – 10s | Inline progress or skeleton in the affected region |
| > 10s or unknown | Determinate progress if measurable; otherwise status text plus Cancel. Long jobs move to background with a notification ([notifications-and-messaging](notifications-and-messaging.md)) |

- Show a spinner only after ~300ms to avoid flicker on fast responses; once shown, keep it at least ~500ms.
- Pressed state appears immediately (Ant "react immediately"). Never wait for an animation to enable a control.
- Errors appear without easing delay. Do not shake fields.

## Studio (P8) motion

| Event | Motion |
| ----- | ------ |
| Run starts | Run dock opens (Slow, ease-out) if collapsed; Run becomes Cancel at once |
| Node executing | Steady status indicator on the node (subtle pulse or spinner) plus status text in the dock |
| Node done / failed | Instant state change; no celebration animation |
| Streaming output | Append text in place. Do not animate each token. Keep scroll pinned only if the user is at the bottom |
| Selection change | Inspector content swaps instantly; canvas pans only if the node is off-screen |
| Canvas pan/zoom on "fit" | Mid, ease-in-out; instant under reduced motion |

## Lists and data

- Insert: highlight the new row briefly (background fade, Mid) so it can be found; no slide-in.
- Remove: fade out (Fast) or remove instantly; keep scroll position stable.
- Reorder by drag: item follows the pointer; others shift with Fast ease-in-out ([keyboard-and-power-use](keyboard-and-power-use.md)).
- Live data: update values in place. Do not reflow neighbors.

## Reduced motion

When the OS reports `prefers-reduced-motion: reduce`:

| Default | Reduced |
| ------- | ------- |
| Slide or scale | Fade (Fast) or instant |
| Canvas animated pan/zoom | Jump |
| Pulsing status | Static icon plus text |
| Skeleton shimmer | Static skeleton |
| Progress bar | Unchanged (it carries information) |

Implement via a token or media query at the theme level, not per component. Anything that moves for more than 5 seconds needs a pause control (WCAG 2.2.2, [wcag-22-and-aria-patterns](wcag-22-and-aria-patterns.md)). No flashing more than three times per second (WCAG 2.3.1).

## Loading motion

- Skeleton matches the final layout (no shift when content arrives; see `@fe-performance` CLS).
- Never block the whole page with a spinner overlay when one region is loading.
- Determinate progress for known-length jobs (import, export, eval batch).
- Indeterminate progress always has a text label ("Running step 3 of 7" beats a bare spinner).

## Checklist

- [ ] Every animation orients or confirms; none is decorative
- [ ] Only duration and easing tokens; no literal values
- [ ] Route changes are instant
- [ ] Reduced motion handled at the theme level
- [ ] Spinners delayed and labeled; progress determinate when measurable
- [ ] No animation gates input or enabling a control

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| Modal bounce or overshoot | Ease-out fade/scale, Slow |
| Save enabled only after an animation finishes | Immediate state change |
| Field shake on error | Inline error text and focus |
| Animated count-up of metrics | Show the value |
| Token-by-token fade-in of streamed output | Plain append |
| Auto-playing motion on dashboards | Static charts ([dashboards-and-viz](dashboards-and-viz.md)) |
| Custom cubic-bezier per component | Named easing token |
