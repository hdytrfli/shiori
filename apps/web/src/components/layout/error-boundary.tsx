import { TriangleAlert } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { StatePage } from "@/components/layout/state-page"

type ErrorBoundaryState = {
  error: Error | null
}

export class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  override render() {
    const { error } = this.state

    if (error) {
      return (
        <StatePage
          icon={TriangleAlert}
          tone="danger"
          title="Something went wrong"
          description={error.message}
          actions={
            <Button
              onClick={() => {
                window.location.reload()
              }}>
              Reload
            </Button>
          }
        />
      )
    }

    return this.props.children
  }
}
