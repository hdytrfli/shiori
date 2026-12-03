import { FileQuestion } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/controls/button"
import { StatePage } from "@/components/layout/state-page"

export function NotFoundPage() {
  return (
    <StatePage
      icon={FileQuestion}
      title="Page not found"
      description="The page you are looking for does not exist or has moved."
      actions={
        <Button asChild>
          <Link to="/books">Back to catalog</Link>
        </Button>
      }
    />
  )
}
