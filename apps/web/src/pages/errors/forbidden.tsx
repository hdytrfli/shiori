import { ShieldX } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/controls/button"
import { StatePage } from "@/components/layout/state-page"

export function ForbiddenPage() {
  return (
    <StatePage
      icon={ShieldX}
      tone="warning"
      title="Administrator access required"
      description="Your account does not have permission to view this page."
      actions={
        <Button asChild variant="secondary">
          <Link to="/books">Back to catalog</Link>
        </Button>
      }
    />
  )
}
