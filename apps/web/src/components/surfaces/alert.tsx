import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react"
import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { CardBody, CardFooter } from "@/components/surfaces/card"
import { cn } from "@/lib/format"

const alert = tv({
  slots: {
    root: "text-xs",
    title: "font-medium text-ink",
    content: "text-ink-muted",
    footer: "flex items-center gap-1.5 text-xs font-medium",
  },
  variants: {
    tone: {
      neutral: { footer: "bg-surface-muted text-ink-muted" },
      error: { footer: "bg-rose-600/15 text-rose-600" },
      warning: { footer: "bg-amber-500/15 text-amber-500" },
      info: { footer: "bg-sky-500/15 text-sky-500" },
      success: { footer: "bg-emerald-500/15 text-emerald-500" },
    },
  },
  defaultVariants: {
    tone: "neutral",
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

const AlertContext = React.createContext<AlertTone>("neutral")

export function AlertRoot({
  tone: toneName = "neutral",
  className,
  children,
}: {
  tone?: AlertTone
  className?: string
  children: React.ReactNode
}) {
  const styles = alert({ tone: toneName })

  return (
    <AlertContext.Provider value={toneName}>
      <div className={styles.root({ class: className })}>{children}</div>
    </AlertContext.Provider>
  )
}

export function AlertBody({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return <CardBody className={cn("space-y-1", className)}>{children}</CardBody>
}

export function AlertTitle({ children }: { children: React.ReactNode }) {
  return <div className={alert().title()}>{children}</div>
}

export function AlertContent({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={alert().content({ class: className })}>{children}</div>
}

export function AlertFooter({ children }: { children?: React.ReactNode }) {
  const toneName = React.useContext(AlertContext)
  const styles = alert({ tone: toneName })
  const Icon = alertIcon[toneName]

  return (
    <CardFooter className={styles.footer()}>
      <Icon className="size-3.5" aria-hidden="true" />
      {alertLabel[toneName]}
      {children}
    </CardFooter>
  )
}

export function Alert({
  tone: toneName = "neutral",
  title,
  children,
  className,
}: {
  tone?: AlertTone
  title?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <AlertRoot tone={toneName} className={className}>
      <AlertBody>
        {title && <AlertTitle>{title}</AlertTitle>}
        <AlertContent>{children}</AlertContent>
      </AlertBody>
      <AlertFooter />
    </AlertRoot>
  )
}
