---
description: How cards, footers, and overlays own their borders and corners.
---

# Surfaces and cards

Cards are built from three parts, and each part owns its own paint.

## Card

`Card` is an inert wrapper. It adds no border, background, radius, padding, or clipping. It only groups the parts.

## CardBody

- Top corners are rounded with `rounded-t-lg`.
- Border on the top, left, and right; no bottom border.
- Background `bg-surface`.
- Uniform padding `p-4` on all sides.

## CardFooter

- Bottom corners are rounded with `rounded-b-lg`.
- Full border on all sides.
- Background `bg-surface-muted` with the same `px-3 py-2` and `min-h-10` as a text input; action buttons grow the strip naturally.
- The top border closes the section above.

## Rules

- Never put `overflow-hidden` on a card wrapper. The parts already own their corners.
- Do not duplicate the footer's background or border at call sites.
- Cards that contain a table or a tab rail use `CardBody className="p-0"` and let the content be full-bleed.
- A section between the body and footer uses `border-x border-t border-line bg-surface`, so the enclosure stays continuous.
- Every card closes with a footer.
- Footer navigation such as “View all” or “View history” uses `TextLink`; reserve `Button` for actions that change state.

## Sections

`Section` is a content surface for settings and catalog sections:

- `splitLayout` (default `true`) lays out a descriptive side column and content column.
- `splitLayout={false}` stacks the heading above the content.
- It has no vertical padding; `ContentLayout` owns the gaps and optional dividers.
- Heading actions align to the bottom of the heading group.

See **Design system → Layouts**.

## Overlays

Dialogs, drawers, dropdowns, and popovers follow the same idea: rounding comes from the footer, and the container only clips when it needs to scroll. Dialogs cap at `max-h-svh`; dropdowns and popovers use the Radix available height with `overflow-y-auto`.

- `DialogFooter` and `DrawerFooter` use `rounded-b-lg` and negative margins to reach the container edge.
- `DropdownMenuFooter` uses `rounded-b-lg` inside the menu padding.
- Every overlay ends with a footer.
