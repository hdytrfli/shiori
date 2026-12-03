import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cn } from "@/lib/format"

const avatar = tv({
  base: cn(
    "inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full",
    "bg-surface-muted text-xs font-medium text-ink",
  ),
})

const avatarBadge = tv({
  slots: {
    root: "relative inline-flex shrink-0",
    dot: "absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-surface",
  },
  variants: {
    status: {
      busy: { dot: "bg-rose-600" },
      away: { dot: "bg-amber-500" },
      online: { dot: "bg-emerald-500" },
      offline: { dot: "bg-ink-muted" },
    },
  },
  defaultVariants: {
    status: "offline",
  },
})

export type AvatarStatus = NonNullable<VariantProps<typeof avatarBadge>["status"]>

const avatarGroup = tv({
  slots: {
    root: "flex items-center gap-2",
    stack: "flex items-center -space-x-3",
    item: "inline-flex rounded-full ring-2 ring-surface",
    overflow: "text-sm font-medium text-ink-muted",
  },
  variants: {
    size: {
      md: {},
      sm: {
        stack: "-space-x-2",
        item: "ring-1",
        overflow: "text-xs",
      },
    },
  },
  defaultVariants: { size: "md" },
})

function initialsFrom(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"
  if (parts.length === 1) return (parts[0] ?? "").slice(0, 2).toUpperCase()
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase()
}

function countLabel(count: number): string {
  return count > 99 ? "99+" : "+" + count
}

export function Avatar({
  name,
  src,
  className,
  ref,
  ...props
}: React.ComponentProps<"span"> & {
  name: string
  src?: string
}) {
  const [failed, setFailed] = React.useState(false)

  return (
    <span ref={ref} title={name} className={avatar({ class: className })} {...props}>
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          className="size-full object-cover"
          onError={() => {
            return setFailed(true)
          }}
        />
      ) : (
        initialsFrom(name)
      )}
    </span>
  )
}

export function AvatarBadge({
  children,
  status,
  className,
}: {
  children: React.ReactNode
  status: AvatarStatus
  className?: string
}) {
  const styles = avatarBadge({ status })

  return (
    <span className={styles.root({ class: className })}>
      {children}
      <span title={status} className={styles.dot()} aria-hidden="true" />
      <span className="sr-only">{status}</span>
    </span>
  )
}

export function AvatarGroup({
  children,
  max = 4,
  size = "md",
  className,
}: {
  children: React.ReactNode
  max?: number
  size?: "md" | "sm"
  className?: string
}) {
  const items = React.Children.toArray(children)
  const visible = items.slice(0, max)
  const overflow = items.length - visible.length
  const styles = avatarGroup({ size })
  const avatarSize = size === "sm" ? "size-6" : "size-8"

  return (
    <div className={styles.root({ class: className })}>
      <div className={styles.stack()}>
        {visible.map((child, index) => {
          let item = child
          if (React.isValidElement(child)) {
            const element = child as React.ReactElement<{ className?: string }>
            item = React.cloneElement(element, {
              className: cn(avatarSize, element.props.className),
            })
          }
          return (
            <span key={index} className={styles.item()}>
              {item}
            </span>
          )
        })}
      </div>
      {overflow > 0 && <span className={styles.overflow()}>{countLabel(overflow)}</span>}
    </div>
  )
}
