import { ArrowUpRight } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/format"

const textLink = tv({
  base: "font-medium text-accent-surface",
})

const arrow = <ArrowUpRight className="ml-0.5 inline size-3.5 align-middle" aria-hidden="true" />

export function TextLink({
  asChild = false,
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}) {
  const styles = textLink({ class: className })

  if (
    asChild &&
    React.isValidElement<{ className?: string; children?: React.ReactNode }>(children)
  ) {
    return React.cloneElement(
      children,
      { ...props, className: cn(styles, children.props.className) },
      <React.Fragment>
        {children.props.children}
        {arrow}
      </React.Fragment>,
    )
  }

  return (
    <a className={styles} {...props}>
      {children}
      {arrow}
    </a>
  )
}
