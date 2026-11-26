import * as React from "react"

import { StateMessage } from "@/components/surfaces/state-message"

export function LoadingState({
  title = "Loading…",
  description,
  className,
}: {
  title?: string
  description?: string
  className?: string
}) {
  return <StateMessage loading title={title} description={description} className={className} />
}
