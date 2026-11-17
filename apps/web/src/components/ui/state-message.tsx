import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

const stateMessage = tv({
  slots: {
    root: "flex flex-col items-center justify-center gap-4 px-6 py-16 text-center",
    body: "flex flex-col items-center gap-1",
    icon: "flex size-10 items-center justify-center rounded-full bg-surface-muted",
    title: "text-base font-semibold text-ink",
    description: "max-w-sm text-sm leading-6 text-ink-muted",
    actions: "mt-2 flex flex-wrap items-center justify-center gap-2",
  },
  variants: {
    tone: {
      neutral: { icon: "text-ink-muted" },
      danger: { icon: "bg-rose-600/15 text-rose-600" },
      warning: { icon: "bg-amber-500/15 text-amber-500" },
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
})

export type StateTone = NonNullable<VariantProps<typeof stateMessage>["tone"]>

export function StateMessage({
  icon: Icon,
  tone,
  title,
  description,
  actions,
  className,
}: {
  icon?: React.ElementType
  tone?: StateTone
  title: string
  description: string
  actions?: React.ReactNode
  className?: string
}) {
  const styles = stateMessage({ tone })

  return (
    <div className={styles.root({ class: className })}>
      {Icon && (
        <span className={styles.icon()}>
          <Icon className="size-5" aria-hidden="true" />
        </span>
      )}
      <div className={styles.body()}>
        <div className={styles.title()}>{title}</div>
        <p className={styles.description()}>{description}</p>
      </div>
      {actions && <div className={styles.actions()}>{actions}</div>}
    </div>
  )
}
