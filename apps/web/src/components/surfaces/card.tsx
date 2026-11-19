import * as React from "react"

import { cn } from "@/lib/format"

function hasCardFooter(children: React.ReactNode): boolean {
  let found = false

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return
    if (child.type === CardFooter) {
      found = true
      return
    }
    if (child.type === React.Fragment) {
      const fragment = child as React.ReactElement<{ children?: React.ReactNode }>
      if (hasCardFooter(fragment.props.children)) found = true
    }
  })

  return found
}

export function Card({ className, ref, children, ...props }: React.ComponentProps<"div">) {
  if (import.meta.env.DEV && !hasCardFooter(children)) {
    throw new Error("Card requires a CardFooter. Every card must close with a footer.")
  }

  return (
    <div ref={ref} className={className} {...props}>
      {children}
    </div>
  )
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
