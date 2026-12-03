import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type Modifier,
  type UniqueIdentifier,
} from "@dnd-kit/core"
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable"
import * as React from "react"

import { cn } from "@/lib/format"

type DragDropProps = {
  children: React.ReactNode
  collisionDetection?: CollisionDetection
  modifiers?: Modifier[]
  onDragStart?: (event: DragStartEvent) => void
  onDragOver?: (event: DragOverEvent) => void
  onDragEnd?: (event: DragEndEvent) => void
  onDragCancel?: () => void
  renderOverlay?: (activeId: UniqueIdentifier) => React.ReactNode
  overlayClassName?: string
}

/**
 * Shared drag-and-drop boundary. Owns the sensors, the drag overlay, and the
 * active item state so lists and boards only describe their own data.
 */
export function DragDrop({
  children,
  collisionDetection = closestCenter,
  modifiers,
  onDragStart,
  onDragOver,
  onDragEnd,
  onDragCancel,
  renderOverlay,
  overlayClassName,
}: DragDropProps) {
  const [activeId, setActiveId] = React.useState<UniqueIdentifier | null>(null)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id)
    if (onDragStart) onDragStart(event)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null)
    if (onDragEnd) onDragEnd(event)
  }

  const handleDragCancel = () => {
    setActiveId(null)
    if (onDragCancel) onDragCancel()
  }

  let overlayContent: React.ReactNode = null
  if (activeId !== null && renderOverlay) overlayContent = renderOverlay(activeId)

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      modifiers={modifiers}
      onDragStart={handleDragStart}
      onDragOver={onDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}>
      {children}
      <DragOverlay className={cn("cursor-grabbing", overlayClassName)}>
        {overlayContent}
      </DragOverlay>
    </DndContext>
  )
}
