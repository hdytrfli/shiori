import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

const heading = tv({
  slots: {
    root: "flex items-end justify-between gap-4",
    body: "min-w-0",
    label: "text-xs font-medium text-ink-muted",
    title: "text-ink",
    excerpt: "text-ink-muted",
    actions: "flex shrink-0 items-center gap-2",
  },
  variants: {
    size: {
      page: {
        root: "mb-6",
        title: "text-2xl font-semibold tracking-tight",
        excerpt: "mt-1 line-clamp-2 max-w-2xl text-sm leading-6",
      },
      section: {
        root: "mb-4",
        title: "text-base font-semibold",
        excerpt: "mt-1.5 max-w-2xl text-sm leading-6",
      },
      sub: {
        root: "mb-3",
        title: "text-sm font-medium",
        excerpt: "mt-1 max-w-2xl text-xs leading-5",
      },
    },
    hasLabel: {
      true: { title: "mt-1" },
    },
  },
  defaultVariants: {
    size: "section",
    hasLabel: false,
  },
})

export type HeadingSize = NonNullable<VariantProps<typeof heading>["size"]>

export function Heading({
  label,
  title,
  excerpt,
  actions,
  size,
  as,
  className,
}: {
  label?: string
  title: string
  excerpt?: string
  actions?: React.ReactNode
  size?: HeadingSize
  as?: React.ElementType
  className?: string
}) {
  const Title = (as ?? (size === "page" ? "h1" : "h2")) as React.ElementType
  const styles = heading({ size, hasLabel: Boolean(label) })

  return (
    <div className={styles.root({ class: className })}>
      <div className={styles.body()}>
        {label && <div className={styles.label()}>{label}</div>}
        <Title className={styles.title()}>{title}</Title>
        {excerpt && <p className={styles.excerpt()}>{excerpt}</p>}
      </div>
      {actions && <div className={styles.actions()}>{actions}</div>}
    </div>
  )
}
