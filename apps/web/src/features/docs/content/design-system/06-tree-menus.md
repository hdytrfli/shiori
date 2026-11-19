---
description: One collapsible tree for nested navigation, with single or multiple open branches.
---

# Tree menus

`TreeMenu` and `TreeMenuItem` are the only tree primitives. Every example in `/components` composes the same two components, so a change to the base reaches all of them.

## Anatomy

```tsx
<TreeMenu aria-label="Workspace tree" defaultOpen={["workspace"]}>
  <TreeMenuItem value="workspace" label="Workspace" icon={<BookOpen className="size-4" />}>
    <TreeMenuItem value="documents" label="Documents" />
    <TreeMenuItem value="templates" label="Templates" />
  </TreeMenuItem>
  <TreeMenuItem value="people" label="People" />
</TreeMenu>
```

- `TreeMenu` owns the open state and the tree semantics.
- `TreeMenuItem` renders one row and nests any child rows.
- Rows with children toggle on click; leaves call `onSelect`.
- Nested groups indent with a left guide line, so depth is visible without extra wrappers.
- Branches animate their height on toggle; reduced-motion users get an instant switch.

## Open modes

- `type="multiple"` (default) keeps any number of branches open.
- `type="single"` closes the previous branch when another opens, like an accordion.
- `defaultOpen` sets the branches that start open, including nested ones.
- `open` and `onOpenChange` make the tree controlled when the URL or a parent owns the state.

## Rows

- `icon` places a leading icon; leaves reserve the same space so labels stay aligned.
- `badge` shows a count with the shared badge component. Use it for counts, not status.
- `activeValue` highlights the current row and sets `aria-current="page"`.
- Arrow right and arrow left expand and collapse a focused branch.

## Rules

- Keep one tree per navigation region; do not nest trees.
- Use icons when they speed up recognition, not on every row by habit.
- Do not go deeper than three levels.
- Trees are for navigation. Use cards, lists, or sections for content.
- Compose the same primitives instead of copying their styles.
