import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react"
import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { cn } from "@/lib/format"
import { tone } from "@/lib/shared-styles"

const alert = tv({
  slots: {
    root: "text-xs",
    title: "font-medium text-ink",
    content: "text-ink-muted",
    footer: "flex items-center gap-1.5 text-xs font-medium",
  },
  variants: {
    tone: {
      neutral: { footer: cn(tone.surface.neutral, tone.text.neutral) },
      error: { footer: cn(tone.surface.error, tone.text.error) },
      warning: { footer: cn(tone.surface.warning, tone.text.warning) },
      info: { footer: cn(tone.surface.info, tone.text.info) },
      success: { footer: cn(tone.surface.success, tone.text.success) },
    },
    hasTitle: {
      true: { content: "mt-1" },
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
    <Card className={styles.root({ class: className })}>
      <CardBody>
        {title && <div className={styles.title()}>{title}</div>}
        <div className={styles.content()}>{children}</div>
      </CardBody>
      <CardFooter className={styles.footer()}>
        <Icon className="size-3.5" aria-hidden="true" />
        {alertLabel[tone ?? "neutral"]}
      </CardFooter>
    </Card>
  )
}
