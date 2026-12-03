---
description: tv conventions, refs, and the styling rules every component follows.
---

# Components

Components are written with `tailwind-variants` (`tv`), plain props, and compound parts when the component owns internal structure.

## Variants

```ts
const buttonVariants = tv({
  base: "inline-flex items-center justify-center rounded-md text-sm font-medium",
  variants: {
    variant: {
      primary: "bg-accent-surface text-accent-ink",
      secondary: "border border-line text-ink bg-surface",
      ghost: "text-ink bg-transparent hover:bg-surface-muted",
      danger: "bg-rose-600 text-on-dark",
    },
    size: {
      md: "",
      sm: "px-2 py-1 text-xs",
      xs: "gap-1 px-1.5 py-0.5 text-xs",
    },
    shape: {
      default: "",
      icon: "",
    },
  },
  compoundVariants: [
    { shape: "icon", size: "md", class: "size-10 p-2" },
    { shape: "icon", size: "sm", class: "size-8 p-1.5" },
  ],
  defaultVariants: { variant: "primary", size: "md", shape: "default" },
})
```

- Extract variant calls before `cn`: `const styles = alert({ tone })`.
- Conditional `cn` takes a single object; keep `className` last.
- Use `{cond && ...}` instead of a ternary with `: null`.

## Composition

A component with internal structure should expose parts, not a single API that swaps markup through props.

- Name the parts: `Root`, `Trigger`, `Content`, `Item`, `Search`, `Footer`.
- Export all parts from the same module.
- Share state through context and a hook (`useFilter`, `useSelect`) so parts stay coordinated.
- Parts accept `children` and `asChild`; do not add props that reach in and replace internal markup.
- Keep a preset only when the same composition repeats. A preset must be a thin composition of the parts.

```tsx
<FilterRoot value={value} onChange={setValue}>
  <FilterTrigger label="Status" />
  <FilterContent>
    <FilterSearch />
    <FilterOptions>
      <FilterOption value="active">Active</FilterOption>
    </FilterOptions>
  </FilterContent>
  <FilterFooter>
    <FilterReset />
    <FilterApply />
  </FilterFooter>
</FilterRoot>
```

Then a convenience preset composes those parts:

```tsx
export function DataTableFilter(props) {
  return (
    <FilterRoot {...props}>
      <FilterTrigger ... />
      ...
    </FilterRoot>
  )
}
```

- Avoid boolean or layout props that change internal markup; compose the part instead.
- Keep leaf controls (`Button`, `Badge`, `Input`) variant-driven; composition is for structure.
- Preserve accessibility in the parts: roles, ids, labels, and focus flow belong to the compound family.
- Represent every part and preset in the catalog.

## Migration

1. Add the compound parts alongside the current component.
2. Rebuild the current component as a preset on those parts.
3. Migrate call sites that need custom structure.
4. Remove the old config props only after the call sites move.
5. Update docs and catalog in the same change.

## Shared CSS

Cross-component recipes live as real component classes in `index.css` under `@layer components`:

- `.shiori-field` for inputs, textareas, select triggers, and filter triggers.
- `.shiori-menu-item`, `.shiori-menu-option`, `.shiori-menu-label`, `.shiori-menu-group`, `.shiori-menu-empty` for menu and option rows.
- `.shiori-panel`, `.shiori-card-body`, `.shiori-card-footer` for surface chrome.
- `.shiori-overlay-footer`, `.shiori-overlay-actions` for overlay footers.
- `.shiori-disabled`, `.shiori-disabled-soft`, `.shiori-readonly` for shared control states.

Values stay in Tailwind theme tokens; component variants stay in `tv`; these classes only hold the stable shared recipe. They sit in the components layer, so utility classes still override them at call sites.

Use the `selected:` custom variant for Radix checked/indeterminate styling. It expands to `:enabled:is([data-state="checked"], [data-state="indeterminate"])`, so checked boxes and indeterminate boxes share one state style.

## Buttons

- `md` is the default; `sm` and `xs` are compact text sizes.
- `shape="icon"` keeps the button square: `md` is 40px with `p-2`, `sm` is 32px with `p-1.5`.
- Only `md` buttons (text or `shape="icon"`) belong in a `GroupWrapper`; `sm`/`xs` are shorter and break the shared height.
- `variant="primary"` uses the accent surface with the paired accent ink; `variant="danger"` uses `rose-600` with `text-on-dark` in both themes.
- Disabled buttons use the muted surface and text with a transparent border; loading buttons keep the line border so the two states stay distinct.
- Icon-only buttons pass `tooltip`; the Button derives `aria-label` from it.

```tsx
<Button variant="danger">Delete record</Button>
<Button shape="icon" size="sm" tooltip="View options">
  <Settings2 className="size-4" />
</Button>
```

## Groups

`GroupWrapper` combines same-height controls:

- Collapses shared borders and keeps the radius on the ends only.
- Works for buttons and form controls (for example an input with its search action).
- Buttons inside use `md` (text or `shape="icon"`); the group is not a card and needs no footer.
- Pass `invalid` to color the whole group, including the nested input and the action button.

## Refs

React 19 style: declare `ref` as a normal prop and pass it through. Do not use `withRef` or `forwardRef`.

```tsx
export function Card({ className, ref, ...props }: React.ComponentProps<"div">) {
  return <div ref={ref} className={className} {...props} />
}
```

## Styling rules

- No focus rings or focus-visible rings. Focused fields only get a slightly stronger border.
- Tooltips are only exposed through `Button` with `shape="icon"` and the `tooltip` prop. Icon-only buttons should pass it so the label appears on hover, including when disabled. Do not build standalone tooltips or attach them to text.
- No arbitrary values.
- No inline comments in components; let names explain the code.
- Do not leave empty `focusRing` constants or unused variant slots.

## Composition

- Categories mirror the catalog tabs, so a folder always answers "where does this live?".
- Components are plug-and-play. Pages compose them with props and layout classes, not one-off restyling; repeated overrides belong in the component.
- Primitives stay free of domain rules; composed controls combine them with the design system.
- Wrap same-height controls in `GroupWrapper`; it collapses shared borders and keeps radii on the ends only.
- Only `md` buttons (text or `shape="icon"`) belong in a group. `sm` and `xs` are shorter and break the shared height.
- Feature components stay in `features/<domain>`.

## Inventory

| Folder                   | Components                                                                                                                                                  |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `components/foundations` | Avatar, Heading, IconTile, Text, TextLink                                                                                                                   |
| `components/controls`    | Button, GroupWrapper, Rating                                                                                                                                |
| `components/forms`       | Checkbox, Combobox, DropdownSelect, Field, Input, MultiCombobox, MultiSelect, OptionCard, RadioGroup, RadioItem, Select, Slider, Switch, Textarea           |
| `components/display`     | Badge, Divider, Skeleton                                                                                                                                    |
| `components/surfaces`    | Alert, Card, EmptyState, ErrorState, LoadingState, Section, StateMessage                                                                                    |
| `components/navigation`  | Breadcrumbs, NavDrawer, PillTabs, ResponsiveTabs, TabNavigation, TreeMenu                                                                                   |
| `components/overlays`    | CommandBar, ConfirmDialog, Dialog, Drawer, Dropdown, HoverPopover, Popover, Toast, Tooltip                                                                  |
| `components/tables`      | DataTable, DataTableFilter, Table, TablePagination, TablePopover, TableSkeleton                                                                             |
| `components/charts`      | CategoryBar, ChartCard, ChartLegend, ChartMetric, ContributionTracker, LineChart, MediaChartCard, ProgressBar, ProgressCircle, Sparkline, StatTile, Tracker |
| `components/layout`      | ContentLayout, ErrorBoundary, InfoList, List, LoadingPage, PageContent, PageLayout, StatePage                                                               |

Before shipping a new component or variant, add it to the matching tab in `/components` so the catalog stays the reference. Catalog examples use generic copy (records, projects, people, documents), never app-specific domain terms.

## State components

`EmptyState`, `ErrorState`, `LoadingState`, `StateMessage`, `StatePage`, and `LoadingPage` share one layout so state views look the same everywhere. Use them instead of writing one-off blocks. `LoadingPage` is the full-screen variant for app boot and session checks.
