import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

const heading = tv({
  slots: {
    root: "flex items-end justify-between gap-4",
    body: "flex min-w-0 flex-col",
    label: "text-xs font-medium text-accent-surface",
    title: "text-ink",
    excerpt: "text-ink-muted",
    actions: "flex shrink-0 items-center gap-2",
  },
  variants: {
    size: {
      page: {
        root: "mb-6",
        body: "gap-1",
        title: "text-2xl font-semibold tracking-tight",
        excerpt: "line-clamp-2 max-w-2xl text-sm leading-6",
      },
      section: {
        root: "mb-4",
        body: "gap-1.5",
        title: "text-base font-semibold",
        excerpt: "max-w-2xl text-sm leading-6",
      },
      sub: {
        root: "mb-3",
        body: "gap-1",
        title: "text-sm font-medium",
        excerpt: "max-w-2xl text-xs leading-5",
      },
    },
  },
  defaultVariants: {
    size: "section",
  },
})

export type HeadingSize = NonNullable<VariantProps<typeof heading>["size"]>

const titleTag = {
  sub: "h2",
  page: "h1",
  section: "h2",
} as const satisfies Record<HeadingSize, React.ElementType>

const HeadingContext = React.createContext<HeadingSize>("section")

function useHeadingSize() {
  return React.useContext(HeadingContext)
}

export function HeadingRoot({
  size = "section",
  className,
  children,
}: {
  size?: HeadingSize
  className?: string
  children: React.ReactNode
}) {
  const styles = heading({ size })

  return (
    <HeadingContext.Provider value={size}>
      <div className={styles.root({ class: className })}>{children}</div>
    </HeadingContext.Provider>
  )
}

export function HeadingBody({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const size = useHeadingSize()

  return <div className={heading({ size }).body({ class: className })}>{children}</div>
}

export function HeadingLabel({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return <div className={heading().label({ class: className })}>{children}</div>
}

export function HeadingTitle({
  as,
  className,
  children,
}: {
  as?: React.ElementType
  className?: string
  children: React.ReactNode
}) {
  const size = useHeadingSize()
  const Title = as ?? titleTag[size]

  return <Title className={heading({ size }).title({ class: className })}>{children}</Title>
}

export function HeadingExcerpt({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const size = useHeadingSize()

  return <p className={heading({ size }).excerpt({ class: className })}>{children}</p>
}

export function HeadingActions({ children }: { children: React.ReactNode }) {
  return <div className={heading().actions()}>{children}</div>
}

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
  return (
    <HeadingRoot size={size} className={className}>
      <HeadingBody>
        {label && <HeadingLabel>{label}</HeadingLabel>}
        <HeadingTitle as={as}>{title}</HeadingTitle>
        {excerpt && <HeadingExcerpt>{excerpt}</HeadingExcerpt>}
      </HeadingBody>
      {actions && <HeadingActions>{actions}</HeadingActions>}
    </HeadingRoot>
  )
}
