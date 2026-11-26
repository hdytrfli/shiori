import * as React from "react"

import { LoadingState } from "@/components/surfaces/loading-state"

export function LoadingPage({
  title = "Loading…",
  description,
}: {
  title?: string
  description?: string
}) {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <LoadingState title={title} description={description} />
    </div>
  )
}
