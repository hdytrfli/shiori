import * as React from "react"

import { Card, CardBody, CardFooter } from "@/components/surfaces/card"

const deltaTone: Record<"neutral" | "positive" | "negative", string> = {
  neutral: "text-ink-muted",
  positive: "text-emerald-500",
  negative: "text-rose-600",
}

export function StatTile({
  label,
  value,
  delta,
  tone = "neutral",
  icon: Icon,
  footer,
}: {
  label: string
  value: React.ReactNode
  delta?: string
  tone?: "neutral" | "positive" | "negative"
  icon?: React.ElementType
  footer: React.ReactNode
}) {
  const deltaClassName = "text-xs font-medium " + deltaTone[tone]

  return (
    <Card>
      <CardBody>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-ink-muted">{label}</span>
          {Icon && <Icon className="size-4 text-ink-muted" aria-hidden="true" />}
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-semibold text-ink">{value}</span>
          {delta && <span className={deltaClassName}>{delta}</span>}
        </div>
      </CardBody>
      <CardFooter className="text-xs text-ink-muted">{footer}</CardFooter>
    </Card>
  )
}
