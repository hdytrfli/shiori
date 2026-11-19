import * as React from "react"

import { cn } from "@/lib/format"

export function Card({ className, ref, ...props }: React.ComponentProps<"div">) {
  return <div ref={ref} className={className} {...props} />
}

export function CardBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-t-lg border border-b-0 border-line bg-surface p-4", className)}
      {...props}
    />
  )
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-b-lg border border-line bg-surface-muted px-4 py-2", className)}
      {...props}
    />
  )
}
