import * as React from "react"

import { Button as TremorButton } from "@/components/tremor/button"

export function Button({
  isLoading,
  variant,
  ref,
  ...props
}: React.ComponentProps<typeof TremorButton>) {
  return (
    <TremorButton
      ref={ref}
      variant={isLoading ? "light" : variant}
      isLoading={isLoading}
      {...props}
    />
  )
}
