import * as React from "react"

import { StateMessage } from "@/components/surfaces/state-message"

export function EmptyState({
  title,
  description,
  icon,
  className,
}: {
  title: string
  description: string
  icon?: React.ElementType
  className?: string
}) {
  return <StateMessage icon={icon} title={title} description={description} className={className} />
}
