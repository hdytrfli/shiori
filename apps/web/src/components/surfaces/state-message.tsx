import { Loader } from "lucide-react"
import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cn } from "@/lib/format"
import { tone } from "@/lib/shared-styles"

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
      neutral: { icon: cn(tone.surface.neutral, tone.text.neutral) },
      error: { icon: cn(tone.surface.error, tone.text.error) },
      warning: { icon: cn(tone.surface.warning, tone.text.warning) },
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
  loading = false,
  title,
  description,
  actions,
  className,
}: {
  icon?: React.ElementType
  tone?: StateTone
  loading?: boolean
  title: string
  description?: string
  actions?: React.ReactNode
  className?: string
}) {
  const styles = stateMessage({ tone })

  return (
    <div
      className={styles.root({ class: className })}
      role={loading ? "status" : undefined}
      aria-live={loading ? "polite" : undefined}
      aria-busy={loading ? true : undefined}>
      {(Icon || loading) && (
        <span className={styles.icon()}>
          {loading ? (
            <Loader className="size-5 animate-spin" aria-hidden="true" />
          ) : (
            Icon && <Icon className="size-5" aria-hidden="true" />
          )}
        </span>
      )}
      <div className={styles.body()}>
        <div className={styles.title()}>{title}</div>
        {description && <p className={styles.description()}>{description}</p>}
      </div>
      {actions && <div className={styles.actions()}>{actions}</div>}
    </div>
  )
}
