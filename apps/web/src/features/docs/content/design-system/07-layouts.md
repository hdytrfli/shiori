---
description: Page padding, content gaps, sections, and dividers.
---

# Layouts

Four components compose a page. Each owns one part of the rhythm, so nothing adds spacing twice.

## Demos

- [Split sections](/layout-demos/split)
- [Stacked sections](/layout-demos/stacked)
- [Tabbed sections](/layout-demos/tabbed)

## PageLayout

- Page padding: `py-10`.
- One global width: `mx-auto w-full max-w-5xl`; there is no `maxWidth` prop.
- Heading: eyebrow, title, excerpt, actions, and the optional tab rail.
- `gap-8` between the heading and the content.

Composable form: `PageRoot` + `PageHeader` + `PageContent`. `PageLayout` is a thin preset for the common page. Pages call it once and put a page content component inside.

## PageContent

- Holds the tabs and the page body.
- `gap-8` between the tabs and the content.
- Tabs never add their own margin.

## ContentLayout

- `flex flex-col gap-8`.
- `divided` (default `true`) inserts a `Divider` between items, never after the last.
- Flattens fragments, so conditional tab content still gets the right dividers.
- Use `divided={false}` for dashboards and table content.

```tsx
<ContentLayout divided={false}>
  <Section splitLayout={false} ... />
  <Section splitLayout={false} ... />
</ContentLayout>
```

## Section

- Structure only: no vertical padding.
- `splitLayout` (default `true`) renders the descriptive side column and content column.
- `splitLayout={false}` stacks the heading above the content.
- Carries `title`, `description`, optional `actions`, and the content.
- Composable form: `SectionRoot` + `SectionHeader` + `SectionBody`. `Section` is the preset. `SectionRoot` owns the split/stack decision through context.

```tsx
<Section title="Workspace" description="Defaults for the team.">
  ...
</Section>
```

## FormGrid

- `columns` sets the `--column-size` custom property used by the responsive grid template, so `columns={1}` keeps a single column.
- `Field span="full"` spans the row; `span={n}` spans multiple columns. Textareas span automatically.
- Use it inside `Section` content so forms share the same field rhythm.

## Rhythm

| Layer           | Owns                                     |
| --------------- | ---------------------------------------- |
| `PageLayout`    | Page padding, max width, heading gap     |
| `PageContent`   | Tabs to content gap                      |
| `ContentLayout` | Gap between blocks and optional dividers |
| `Section`       | Split or stacked content layout          |

- The gap is `gap-8` everywhere.
- Do not add `py`, `mt`, or `mb` to sections or to the blocks inside `ContentLayout`.
- Overview uses `ContentLayout divided={false}`; Settings and the catalog use the divided default.
- When table content is composed explicitly, wrap the filter, table, and pagination in `ContentLayout divided={false}`.
