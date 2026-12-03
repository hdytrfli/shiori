import {
  closestCorners,
  useDroppable,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core"
import { arrayMove } from "@dnd-kit/sortable"
import * as React from "react"

import { SortableGroup, SortableItem } from "@/components/dnd/sortable"
import { cn } from "@/lib/format"

import { DragDrop } from "./drag-drop"

export type KanbanCardData = {
  id: string
}

export type KanbanColumnData<T extends KanbanCardData = KanbanCardData> = {
  id: string
  title: string
  cards: T[]
}

function findColumn<T extends KanbanCardData>(columns: KanbanColumnData<T>[], id: string) {
  return columns.find((column) => {
    return column.id === id
  })
}

function findColumnIdForCard<T extends KanbanCardData>(
  columns: KanbanColumnData<T>[],
  cardId: string,
) {
  const column = columns.find((entry) => {
    return entry.cards.some((card) => {
      return card.id === cardId
    })
  })
  if (!column) return null
  return column.id
}

function KanbanColumn<T extends KanbanCardData>({
  column,
  renderCard,
}: {
  column: KanbanColumnData<T>
  renderCard: (card: T) => React.ReactNode
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })
  const cardIds = column.cards.map((card) => {
    return card.id
  })
  const cardLabel = column.cards.length === 1 ? "1 card" : column.cards.length + " cards"

  return (
    <section className="flex min-w-0 flex-col gap-2">
      <header className="flex items-center justify-between gap-2 px-1">
        <h3 className="text-sm font-semibold text-ink">{column.title}</h3>
        <span className="text-xs text-ink-muted tabular-nums">{cardLabel}</span>
      </header>
      <SortableGroup
        ref={setNodeRef}
        items={cardIds}
        className={cn(
          "flex min-h-40 flex-1 flex-col gap-2 rounded-lg transition-colors",
          isOver && "bg-surface-muted",
        )}>
        {column.cards.map((card) => {
          return (
            <SortableItem
              key={card.id}
              id={card.id}
              dragEntireItem
              className="cursor-grab active:cursor-grabbing">
              {renderCard(card)}
            </SortableItem>
          )
        })}
      </SortableGroup>
    </section>
  )
}

export function Kanban<T extends KanbanCardData>({
  columns,
  onColumnsChange,
  renderCard,
  className,
}: {
  columns: KanbanColumnData<T>[]
  onColumnsChange: (columns: KanbanColumnData<T>[]) => void
  renderCard: (card: T) => React.ReactNode
  className?: string
}) {
  const [activeId, setActiveId] = React.useState<string | null>(null)
  const snapshot = React.useRef<KanbanColumnData<T>[] | null>(null)

  const activeCard = React.useMemo(() => {
    if (activeId === null) return null
    for (const column of columns) {
      for (const card of column.cards) {
        if (card.id === activeId) return card
      }
    }
    return null
  }, [activeId, columns])

  const handleDragStart = (event: DragStartEvent) => {
    snapshot.current = columns
    setActiveId(String(event.active.id))
  }

  const handleDragOver = (event: DragOverEvent) => {
    if (!event.over) return

    const activeCardId = String(event.active.id)
    const overId = String(event.over.id)
    const fromColumnId = findColumnIdForCard(columns, activeCardId)
    if (fromColumnId === null) return

    const overColumn = findColumn(columns, overId)
    let toColumnId: string | null = null
    if (overColumn) {
      toColumnId = overColumn.id
    }
    if (!overColumn) {
      toColumnId = findColumnIdForCard(columns, overId)
    }
    if (toColumnId === null) return
    if (fromColumnId === toColumnId) return

    const fromColumn = findColumn(columns, fromColumnId)
    const toColumn = findColumn(columns, toColumnId)
    if (!fromColumn || !toColumn) return

    const card = fromColumn.cards.find((entry) => {
      return entry.id === activeCardId
    })
    if (!card) return

    const overIndex = toColumn.cards.findIndex((entry) => {
      return entry.id === overId
    })

    const nextColumns = columns.map((column) => {
      if (column.id === fromColumnId) {
        const cards = column.cards.filter((entry) => {
          return entry.id !== activeCardId
        })
        return { ...column, cards }
      }
      if (column.id === toColumnId) {
        const cards = [...column.cards]
        const insertAt = overIndex < 0 ? cards.length : overIndex
        cards.splice(insertAt, 0, card)
        return { ...column, cards }
      }
      return column
    })

    onColumnsChange(nextColumns)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    snapshot.current = null
    setActiveId(null)
    if (!event.over) return

    const activeCardId = String(event.active.id)
    const overId = String(event.over.id)
    if (activeCardId === overId) return
    if (findColumn(columns, overId)) return

    const columnId = findColumnIdForCard(columns, activeCardId)
    if (columnId === null) return

    const column = findColumn(columns, columnId)
    if (!column) return

    const oldIndex = column.cards.findIndex((entry) => {
      return entry.id === activeCardId
    })
    const newIndex = column.cards.findIndex((entry) => {
      return entry.id === overId
    })
    if (oldIndex < 0 || newIndex < 0) return
    if (oldIndex === newIndex) return

    const nextColumns = columns.map((entry) => {
      if (entry.id !== columnId) return entry
      return { ...entry, cards: arrayMove(entry.cards, oldIndex, newIndex) }
    })
    onColumnsChange(nextColumns)
  }

  const handleDragCancel = () => {
    setActiveId(null)
    if (!snapshot.current) return
    onColumnsChange(snapshot.current)
    snapshot.current = null
  }

  return (
    <DragDrop
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
      renderOverlay={() => {
        if (!activeCard) return null
        return <div className="w-full cursor-grabbing">{renderCard(activeCard)}</div>
      }}>
      <div className={cn("grid gap-4 md:grid-cols-3", className)}>
        {columns.map((column) => {
          return <KanbanColumn key={column.id} column={column} renderCard={renderCard} />
        })}
      </div>
    </DragDrop>
  )
}
