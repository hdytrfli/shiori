import { TriangleAlert } from "lucide-react"
import * as React from "react"

import { StateMessage } from "@/components/surfaces/state-message"

export function ErrorState({
  title = "Something went wrong",
  description,
  action,
  icon = TriangleAlert,
  className,
}: {
  title?: string
  description: string
  action?: React.ReactNode
  icon?: React.ElementType
  className?: string
}) {
  return (
    <StateMessage
      tone="danger"
      icon={icon}
      title={title}
      description={description}
      actions={action}
      className={className}
    />
  )
}
