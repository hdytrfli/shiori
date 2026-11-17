import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react"
import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

const alert = tv({
  slots: {
    root: "overflow-hidden rounded-lg bg-surface text-left",
    header: "rounded-t-card border border-b-0 border-line px-4 py-3 text-xs",
    title: "font-medium text-ink",
    body: "text-ink-muted",
    footer: "flex items-center gap-1.5 rounded-b-card border px-4 py-2 text-xs font-medium",
  },
  variants: {
    tone: {
      neutral: { footer: "border-line bg-surface-muted text-ink-muted" },
      error: { footer: "border-line bg-rose-600/15 text-rose-600" },
      warning: { footer: "border-line bg-amber-500/15 text-amber-500" },
      info: { footer: "border-line bg-sky-500/15 text-sky-500" },
      success: { footer: "border-line bg-emerald-500/15 text-emerald-500" },
    },
    hasTitle: {
      true: { body: "mt-1" },
    },
  },
  defaultVariants: {
    tone: "neutral",
    hasTitle: false,
  },
})

export type AlertTone = NonNullable<VariantProps<typeof alert>["tone"]>

const alertLabel: Record<AlertTone, string> = {
  neutral: "Notice",
  error: "Error",
  warning: "Warning",
  info: "Info",
  success: "Success",
}

const alertIcon: Record<AlertTone, typeof Info> = {
  neutral: Info,
  error: AlertCircle,
  warning: TriangleAlert,
  info: Info,
  success: CheckCircle2,
}

export function Alert({
  tone,
  title,
  children,
  className,
}: {
  tone?: AlertTone
  title?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  const Icon = alertIcon[tone ?? "neutral"]
  const styles = alert({ tone, hasTitle: Boolean(title) })

  return (
    <div className={styles.root({ class: className })}>
      <div className={styles.header()}>
        {title && <div className={styles.title()}>{title}</div>}
        <div className={styles.body()}>{children}</div>
      </div>
      <div className={styles.footer()}>
        <Icon className="size-3.5" aria-hidden="true" />
        {alertLabel[tone ?? "neutral"]}
      </div>
    </div>
  )
}
