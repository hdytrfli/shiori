import * as React from "react"

import { Skeleton } from "@/components/display/skeleton"
import { TableCell, TableRow } from "@/components/tables/table"

const widths = ["w-40", "w-28", "w-32", "w-24"]

export function TableSkeleton({
  rows = 5,
  columns = 4,
  leading = 0,
}: {
  rows?: number
  columns?: number
  leading?: number
}) {
  return (
    <React.Fragment>
      {Array.from({ length: rows }, (_row, rowIndex) => {
        return (
          <TableRow key={rowIndex}>
            {Array.from({ length: leading }, (_item, index) => {
              return (
                <TableCell key={"leading-" + index} className="w-10">
                  <Skeleton className="size-4" />
                </TableCell>
              )
            })}
            {Array.from({ length: columns }, (_column, columnIndex) => {
              return (
                <TableCell key={columnIndex}>
                  <Skeleton className={"h-3 " + (widths[columnIndex % widths.length] ?? "w-24")} />
                </TableCell>
              )
            })}
          </TableRow>
        )
      })}
    </React.Fragment>
  )
}
