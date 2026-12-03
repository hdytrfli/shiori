import {
  SortableContext,
  horizontalListSortingStrategy,
  rectSortingStrategy,
  useSortable,
  verticalListSortingStrategy,
  type SortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVertical } from "lucide-react"
import * as React from "react"

import { List, ListRow } from "@/components/layout/list"
import { cn } from "@/lib/format"

type SortableAxis = "vertical" | "horizontal" | "grid"

const strategyByAxis: Record<SortableAxis, SortingStrategy> = {
  vertical: verticalListSortingStrategy,
  horizontal: horizontalListSortingStrategy,
  grid: rectSortingStrategy,
}

type SortableItemContextValue = {
  attributes: ReturnType<typeof useSortable>["attributes"]
  listeners: ReturnType<typeof useSortable>["listeners"]
  disabled: boolean
  setActivatorNodeRef: (element: HTMLElement | null) => void
}

const SortableItemContext = React.createContext<SortableItemContextValue | null>(null)

function useSortableItemContext() {
  const context = React.useContext(SortableItemContext)
  if (!context) {
    throw new Error("SortableHandle must be rendered inside a SortableItem.")
  }
  return context
}

function DragHandleButton({
  attributes,
  listeners,
  disabled = false,
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<"button"> & {
  attributes: ReturnType<typeof useSortable>["attributes"]
  listeners: ReturnType<typeof useSortable>["listeners"]
}) {
  return (
    <button
      type="button"
      ref={ref}
      disabled={disabled}
      className={cn(
        "inline-flex size-8 shrink-0 cursor-grab items-center justify-center text-ink-muted",
        "disabled:cursor-default disabled:opacity-50",
        className,
      )}
      {...props}
      {...attributes}
      {...listeners}>
      {children ?? <GripVertical aria-hidden="true" />}
    </button>
  )
}

export function SortableGroup({
  items,
  axis = "vertical",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  items: string[]
  axis?: SortableAxis
}) {
  return (
    <SortableContext items={items} strategy={strategyByAxis[axis]}>
      <div className={className} {...props}>
        {children}
      </div>
    </SortableContext>
  )
}

export function SortableList({
  items,
  axis = "vertical",
  divided = false,
  className,
  children,
}: {
  items: string[]
  axis?: SortableAxis
  divided?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <SortableContext items={items} strategy={strategyByAxis[axis]}>
      <List divided={divided} className={className}>
        {children}
      </List>
    </SortableContext>
  )
}

export function SortableItem({
  id,
  disabled = false,
  dragEntireItem = false,
  className,
  children,
}: {
  id: string
  disabled?: boolean
  dragEntireItem?: boolean
  className?: string
  children: React.ReactNode
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
    isOver,
  } = useSortable({ id, disabled })

  const style: React.CSSProperties = {
    position: "relative",
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : undefined,
    zIndex: isDragging ? 1 : undefined,
  }

  const context: SortableItemContextValue = {
    attributes,
    listeners,
    disabled,
    setActivatorNodeRef,
  }

  const dragProps = dragEntireItem
    ? {
        ...attributes,
        ...listeners,
      }
    : {}

  return (
    <SortableItemContext.Provider value={context}>
      <div
        ref={setNodeRef}
        style={style}
        data-dragging={isDragging ? true : undefined}
        data-over={isOver ? true : undefined}
        className={cn("touch-none", className)}
        {...dragProps}>
        {children}
      </div>
    </SortableItemContext.Provider>
  )
}

export function SortableListItem({
  id,
  leading,
  title,
  description,
  trailing,
  dragLabel = "Reorder item",
  disabled = false,
  className,
}: {
  id: string
  leading?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  trailing?: React.ReactNode
  dragLabel?: string
  disabled?: boolean
  className?: string
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
    isOver,
  } = useSortable({ id, disabled })

  const style: React.CSSProperties = {
    position: "relative",
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : undefined,
    zIndex: isDragging ? 1 : undefined,
  }

  return (
    <li
      ref={setNodeRef}
      style={style}
      data-dragging={isDragging ? true : undefined}
      data-over={isOver ? true : undefined}
      className="touch-none">
      <ListRow
        leading={leading}
        title={title}
        description={description}
        className={className}
        trailing={
          <React.Fragment>
            {trailing}
            <DragHandleButton
              ref={setActivatorNodeRef}
              attributes={attributes}
              listeners={listeners}
              disabled={disabled}
              aria-label={dragLabel}
            />
          </React.Fragment>
        }
      />
    </li>
  )
}

export function SortableHandle({ className, children, ...props }: React.ComponentProps<"button">) {
  const { attributes, listeners, disabled, setActivatorNodeRef } = useSortableItemContext()

  return (
    <DragHandleButton
      ref={setActivatorNodeRef}
      attributes={attributes}
      listeners={listeners}
      disabled={disabled}
      className={className}
      {...props}>
      {children}
    </DragHandleButton>
  )
}
