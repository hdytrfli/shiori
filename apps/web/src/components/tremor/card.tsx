import * as React from "react"

import { cn } from "@/lib/format"

export function Card({ className, ref, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      ref={ref}
      className={cn(
        "relative w-full rounded-card border border-line bg-surface p-6 text-left",
        className,
      )}
      tremor-id="tremor-raw"
      {...props}
    />
  )
}

export function CardBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("rounded-t-card border border-b-0 border-line", className)} {...props} />
  )
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-b-card border border-line", className)} {...props} />
}
