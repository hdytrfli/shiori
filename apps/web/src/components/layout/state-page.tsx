import * as React from "react"

import { StateMessage, type StateTone } from "@/components/surfaces/state-message"

export function StatePage({
  icon,
  tone,
  title,
  description,
  actions,
}: {
  icon?: React.ElementType
  tone?: StateTone
  title: string
  description: string
  actions?: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <StateMessage
        icon={icon}
        tone={tone}
        title={title}
        description={description}
        actions={actions}
      />
    </div>
  )
}
