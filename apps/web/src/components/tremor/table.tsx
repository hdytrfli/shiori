import * as React from "react"

import { cn } from "@/lib/format"

export type TableSize = "default" | "small" | "icon"

const TableSizeContext = React.createContext<TableSize>("default")

const cellSize: Record<TableSize, string> = {
  default: "h-10 px-4 py-1",
  small: "h-8 px-3 py-1 text-xs",
  icon: "size-10 min-w-10 p-0 text-center",
}

export function Table({
  className,
  size = "default",
  ref,
  ...props
}: React.ComponentProps<"table"> & { size?: TableSize }) {
  return (
    <TableSizeContext.Provider value={size}>
      <table
        ref={ref}
        tremor-id="tremor-raw"
        className={cn("w-full caption-bottom border-b border-line", className)}
        {...props}
      />
    </TableSizeContext.Provider>
  )
}

export function TableHead({ className, ref, ...props }: React.ComponentProps<"thead">) {
  return <thead ref={ref} className={cn(className)} {...props} />
}

export function TableBody({ className, ref, ...props }: React.ComponentProps<"tbody">) {
  return <tbody ref={ref} className={cn("divide-y divide-line", className)} {...props} />
}

export function TableRow({ className, ref, ...props }: React.ComponentProps<"tr">) {
  const size = React.useContext(TableSizeContext)
  return (
    <tr
      ref={ref}
      className={cn({ "min-h-8": size === "small", "min-h-10": size !== "small" }, className)}
      {...props}
    />
  )
}

export function TableHeaderCell({
  className,
  size,
  ref,
  ...props
}: React.ComponentProps<"th"> & { size?: TableSize }) {
  const tableSize = React.useContext(TableSizeContext)
  return (
    <th
      ref={ref}
      className={cn(
        "border-b border-line text-left text-sm font-medium whitespace-nowrap text-ink",
        cellSize[size ?? tableSize],
        className,
      )}
      {...props}
    />
  )
}

export function TableCell({
  className,
  size,
  ref,
  ...props
}: React.ComponentProps<"td"> & { size?: TableSize }) {
  const tableSize = React.useContext(TableSizeContext)
  return (
    <td
      ref={ref}
      className={cn(
        "text-sm whitespace-nowrap text-ink-muted",
        cellSize[size ?? tableSize],
        className,
      )}
      {...props}
    />
  )
}
