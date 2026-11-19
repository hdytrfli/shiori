---
description: Chart and metric components, their tokens, and where each one belongs.
---

# Charts

Charts live in `components/charts` and share the same theme, type scale, and surfaces as the rest of the app.

## Components

| Component             | Use                                                         |
| --------------------- | ----------------------------------------------------------- |
| `Sparkline`           | A small trend line without axes                             |
| `LineChartSupport`    | The base line chart with axes, tooltip, and optional legend |
| `MediaChartCard`      | A titled chart with value, previous value, and a footer     |
| `ProgressBar`         | A single share of a whole                                   |
| `ProgressCircle`      | A compact share of a whole                                  |
| `CategoryBar`         | A stacked split across categories                           |
| `Tracker`             | Daily status blocks across a range                          |
| `ContributionTracker` | A GitHub-style heat grid                                    |
| `StatTile`            | A metric with an optional delta and a footer                |

## Rules

- Use Tailwind’s semantic colors: `emerald-500`, `sky-500`, `amber-500`, `rose-600`, `violet-500`.
- Heat levels use `emerald-200` through `emerald-500`; the empty cell uses `bg-surface-muted`.
- Keep chart text at `text-xs`.
- Chart cards are real cards: `CardBody` for the chart, `CardFooter` for the time range or context.
- `StatTile` requires a footer and uses `tone="positive"` or `"negative"` only for the delta.
- Charts are theme-aware; do not hardcode colors in SVG or styles.

## Example

```tsx
<MediaChartCard
  title="Catalog activity"
  value="42"
  previous="38"
  footer={<span>Last 7 days</span>}
  data={trend}
  categories={["Available", "Borrowed"]}
  colors={["emerald", "blue"]}
/>
```

```tsx
<StatTile
  label="Books"
  value="128"
  delta="+12"
  tone="positive"
  icon={BookOpen}
  footer="Added in the last 30 days"
/>
```
