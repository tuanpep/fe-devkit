# Dashboards and data visualization

Ant: [visualization-page](https://ant.design/docs/spec/visualization-page), [data-display](https://ant.design/docs/spec/data-display), [data-format](https://ant.design/docs/spec/data-format). Index: [ant-spec-index](ant-spec-index.md). Color: [color-and-contrast](color-and-contrast.md). States: [feedback-states](feedback-states.md).

Charts orient; lists and details act. A dashboard is a P4 module or a P2 tab, never the only path to a workflow.

## When a dashboard is appropriate

| Fit | Poor fit |
| --- | -------- |
| Snapshot of metrics the server already computes | Replacing a work queue users clear daily (use P1) |
| Drill-down into a list filtered by the clicked segment | Chart as the only path to a mandatory task |
| Trends with explicit date range and time zone | Real-time decorative animation |
| Comparing agent versions or eval runs on one metric | Every metric the backend exposes |

Require product approval before a new dashboard surface in a regulated domain.

## Where charts live in the console

| Surface | Use | Pattern |
| ------- | --- | ------- |
| P4 workbench | Two to four headline metrics with links into catalogs | Stat tiles + one trend |
| P2 detail, Metrics tab | Usage, cost, latency, error rate for one agent, tool, or dataset | P2 tab ([page-templates](page-templates.md)) |
| P1 list header | Count or distribution of the current filtered set | Inline summary row, not a chart wall |
| P8 run dock | Duration, tokens, tool calls of the open run | Text values and a per-step timeline, not a dashboard |
| Eval results | Score per case and per version | Table first; chart as a summary above it |

## Pick the chart from the question

Start from the decision the chart supports, not the chart type.

| Question | Form | Avoid |
| -------- | ---- | ----- |
| How does one number change over time? | Line (area if the total matters) | Bars for dense time series |
| Which items rank highest? | Horizontal bar, sorted | Pie with more than 4 slices |
| What share of the whole? (2–4 parts) | Stacked bar or a single proportion bar | 3D, donut walls |
| Where does time go inside one run? | Timeline / waterfall per step | Pie of step durations |
| Is the current value OK? | Stat tile with delta and threshold text | Gauge |
| How are values distributed? | Histogram or percentile line (p50/p95) | Average only |
| Two metrics related? | Scatter | Dual y-axis line |

## Stat tiles

| Element | Rule |
| ------- | ---- |
| Label | Noun plus unit or period ("Runs, last 7 days") |
| Value | Formatted per locale and [data-format](https://ant.design/docs/spec/data-format): units, abbreviations, fixed decimals per metric |
| Delta | Sign, value, and comparison period in text ("+12% vs prior 7 days"). Arrow and color are extra, never the only signal |
| Threshold | State in words when breached ("Above budget") |
| Link | The tile opens the filtered list or detail behind the number |

Row budget: four tiles at most. More than that, the page has no primary question.

## Layout

- One primary question per row. Most important top-left.
- One shared filter bar (date range, environment, agent) above all widgets. Filters sync to the URL (`@fe-url-state`) and to drill-down lists.
- Date range shows its time zone. Relative ranges ("Last 7 days") show the absolute dates on hover or beside them.
- Grid from [layout-design](layout-design.md): 12 columns, widgets at 3, 4, 6, or 12. Spacing per [spacing-hierarchy](spacing-hierarchy.md): T1 between widgets, T2 between sections.
- Widget frame: title, optional period, the chart, then a link ("View runs"). No per-widget settings menu unless users configure widgets.
- One density for the page. Compact only for trained analysts.

## Chart anatomy

| Element | Rule |
| ------- | ---- |
| Title | States the metric and unit; no "Chart 1" |
| Axes | Start bars at zero. Label units. Limit to 5–7 ticks |
| Legend | Only for 2+ series. Prefer direct labels at line ends |
| Series | At most 5 colors per chart; group the rest as "Other" |
| Tooltip | Exact value, unit, timestamp. Keyboard reachable or mirrored in a table |
| Gridlines | Light and horizontal only |
| Annotations | Mark deploys, version publishes, incidents on the time axis |

## Color

- Categorical palette from tokens, ordered, same series = same color across the product ([color-and-contrast](color-and-contrast.md)).
- Sequential for magnitude, diverging only around a meaningful midpoint (target, zero).
- Status colors (success, warning, error) only for status, not as series colors.
- Check light, dark, and colorblind views. Series need a non-color cue (label, dash, marker) when there are more than two.

## Accessibility

- Status and deltas are never color alone.
- Each chart has a text summary (title plus the key takeaway) and a table view or export of the same data ([export-import-print](export-import-print.md)).
- Charts that are images get `role="img"` and an accessible name; interactive charts need a keyboard path to each point or a linked table.
- Live-updating values announce politely only on meaningful change, not every tick ([wcag-22-and-aria-patterns](wcag-22-and-aria-patterns.md)).
- No motion on data updates under `prefers-reduced-motion` ([motion-feedback](motion-feedback.md)).

## Data freshness and live data

| Case | Rule |
| ---- | ---- |
| Computed periodically | Show "Updated 5 min ago"; manual refresh button |
| Live (open run, streaming metrics) | Update in place; no reflow of other widgets; pause when the tab is hidden. Transport: `@fe-data-sync` |
| Partial period | Mark the incomplete bucket (dashed line or "partial" label) so a drop is not read as a fall |
| Sampled or estimated | Say so in the widget ("Sampled 10%") |

## Empty, loading, error

Same model as [feedback-states](feedback-states.md):

| State | Widget behavior |
| ----- | --------------- |
| Loading | Skeleton the size of the final chart (no layout shift) |
| No data in range | One line plus a way out ("No runs in this range" + widen range) |
| Not enough data | Say the minimum ("Trends appear after 3 days of runs") |
| Error | Per-widget error with retry; other widgets still render |
| Whole page fails | Page-level error banner; keep the filter bar |

## Checklist

- [ ] Each widget answers a named question and links to the list behind it
- [ ] One filter bar, synced to the URL; time zone shown
- [ ] Numbers formatted per locale with units
- [ ] Deltas and thresholds readable without color
- [ ] Table view or export for every chart that matters
- [ ] Per-widget empty, loading, and error states
- [ ] Partial periods and sampling are labeled

## Anti-patterns

| Avoid | Prefer |
| ----- | ------ |
| Dashboard as the home of daily work | P1 queue; dashboard as orientation |
| Pie or donut with many slices | Sorted horizontal bar |
| Dual y-axes | Two aligned charts |
| Truncated bar axis | Bars start at zero |
| Average latency only | p50 and p95 |
| Color-coded delta with no sign | "+12%" text plus color |
| Every widget with its own date picker | One shared filter bar |
| Auto-rotating carousels of charts | Static grid |

## Out of scope

Embedded BI, custom chart builders, ad-hoc query editors. Document as a future epic, not ad-hoc UI. Chart library choice: binding.
