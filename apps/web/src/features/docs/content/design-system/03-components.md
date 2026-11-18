---
description: tv conventions, refs, and the styling rules every component follows.
---

# Components

Components are written with `tailwind-variants` (`tv`) and plain props.

## Variants

```ts
const buttonVariants = tv({
  base: "inline-flex items-center justify-center rounded-md text-sm font-medium",
  variants: {
    variant: {
      primary: "bg-ink text-canvas",
      secondary: "border border-line text-ink bg-surface",
      ghost: "text-ink bg-transparent hover:bg-surface-muted",
      danger: "bg-rose-600 text-canvas",
    },
    size: {
      md: "",
      sm: "px-2 py-1 text-xs",
      xs: "gap-1 px-1.5 py-0.5 text-xs",
      icon: "size-9 p-0",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
})
```

- Extract variant calls before `cn`: `const styles = alert({ tone })`.
- Conditional `cn` takes a single object; keep `className` last.
- Use `{cond && ...}` instead of a ternary with `: null`.

## Refs

React 19 style: declare `ref` as a normal prop and pass it through. Do not use `withRef` or `forwardRef`.

```tsx
export function Card({ className, ref, ...props }: React.ComponentProps<"div">) {
  return <div ref={ref} className={className} {...props} />
}
```

## Styling rules

- No focus rings or focus-visible rings. Focused fields only get a slightly stronger border.
- No arbitrary values.
- No inline comments in components; let names explain the code.
- Do not leave empty `focusRing` constants or unused variant slots.

## Composition

- Primitives in `components/tremor` stay free of domain rules.
- Composed components in `components/ui` combine primitives with the design system.
- Feature components stay in `features/<domain>`.

## State components

`EmptyState`, `ErrorState`, `StateMessage`, and `StatePage` share one layout so empty and error views look the same everywhere. Use them instead of writing one-off blocks.
