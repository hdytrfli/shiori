import type { DragEndEvent } from "@dnd-kit/core"
import { arrayMove } from "@dnd-kit/sortable"
import { FileText, GripVertical, UserRound, X } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Badge } from "@/components/display/badge"
import { DragDrop } from "@/components/dnd/drag-drop"
import { Dropzone } from "@/components/dnd/dropzone"
import { Kanban, type KanbanColumnData } from "@/components/dnd/kanban"
import { SortableList, SortableListItem } from "@/components/dnd/sortable"
import { Avatar } from "@/components/foundations/avatar"
import { ContentLayout } from "@/components/layout/content-layout"
import { ListRow } from "@/components/layout/list"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { Section } from "@/components/surfaces/section"

type Task = {
  id: string
  name: string
  email: string
  role: string
  variant: "success" | "neutral"
}

const initialTasks: Task[] = [
  {
    id: "person-1",
    name: "Avery Chen",
    email: "avery@example.com",
    role: "Administrator",
    variant: "success",
  },
  {
    id: "person-2",
    name: "Jordan Blake",
    email: "jordan@example.com",
    role: "Editor",
    variant: "neutral",
  },
  {
    id: "person-3",
    name: "Riley Park",
    email: "riley@example.com",
    role: "Viewer",
    variant: "neutral",
  },
  {
    id: "person-4",
    name: "Sam Rivera",
    email: "sam@example.com",
    role: "Editor",
    variant: "neutral",
  },
]

function DragHandleIcon() {
  return (
    <span
      className="inline-flex size-8 shrink-0 items-center justify-center text-ink-muted"
      aria-hidden="true">
      <GripVertical />
    </span>
  )
}

function SortableListDemo() {
  const [tasks, setTasks] = React.useState(initialTasks)
  const taskIds = tasks.map((task) => {
    return task.id
  })

  const handleDragEnd = (event: DragEndEvent) => {
    if (!event.over) return
    const activeId = String(event.active.id)
    const overId = String(event.over.id)
    if (activeId === overId) return

    setTasks((current) => {
      const oldIndex = current.findIndex((task) => {
        return task.id === activeId
      })
      const newIndex = current.findIndex((task) => {
        return task.id === overId
      })
      if (oldIndex < 0 || newIndex < 0) return current
      return arrayMove(current, oldIndex, newIndex)
    })
  }

  return (
    <DragDrop
      onDragEnd={handleDragEnd}
      renderOverlay={(activeId) => {
        const task = tasks.find((entry) => {
          return entry.id === String(activeId)
        })
        if (!task) return null
        return (
          <div className="w-full">
            <ListRow
              leading={<Avatar name={task.name} />}
              title={task.name}
              description={task.email}
              trailing={
                <>
                  <Badge variant={task.variant}>{task.role}</Badge>
                  <DragHandleIcon />
                </>
              }
            />
          </div>
        )
      }}>
      <SortableList items={taskIds}>
        {tasks.map((task) => {
          return (
            <SortableListItem
              key={task.id}
              id={task.id}
              leading={<Avatar name={task.name} />}
              title={task.name}
              description={task.email}
              trailing={<Badge variant={task.variant}>{task.role}</Badge>}
              dragLabel={"Reorder " + task.name}
            />
          )
        })}
      </SortableList>
    </DragDrop>
  )
}

type BoardCard = {
  id: string
  title: string
  note: string
  tag: string
  variant: "success" | "info" | "warning" | "neutral"
  assignees: string[]
  due: string
}

const initialBoard: KanbanColumnData<BoardCard>[] = [
  {
    id: "backlog",
    title: "Backlog",
    cards: [
      {
        id: "card-1",
        title: "Document empty states",
        note: "Cover the zero-data paths for tables and lists.",
        tag: "Design",
        variant: "info",
        assignees: ["Avery Chen"],
        due: "Fri",
      },
      {
        id: "card-2",
        title: "Add command shortcuts",
        note: "Give power users a faster path through the app.",
        tag: "Feature",
        variant: "success",
        assignees: ["Jordan Blake", "Riley Park", "Sam Rivera", "Avery Chen"],
        due: "Mon",
      },
      {
        id: "card-3",
        title: "Review onboarding copy",
        note: "Tighten the first-run messages and empty states.",
        tag: "Copy",
        variant: "neutral",
        assignees: ["Riley Park"],
        due: "Next week",
      },
    ],
  },
  {
    id: "progress",
    title: "In progress",
    cards: [
      {
        id: "card-4",
        title: "Ship table pagination",
        note: "Keep the page controls aligned with the table shell.",
        tag: "Bug",
        variant: "warning",
        assignees: ["Sam Rivera", "Avery Chen"],
        due: "Today",
      },
      {
        id: "card-5",
        title: "Polish select groups",
        note: "Match the field and action states across the group.",
        tag: "Design",
        variant: "info",
        assignees: ["Avery Chen"],
        due: "Wed",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      {
        id: "card-6",
        title: "Audit form labels",
        note: "Every field is named and tied to its hint.",
        tag: "Done",
        variant: "success",
        assignees: ["Jordan Blake"],
        due: "Done",
      },
      {
        id: "card-7",
        title: "Unify disabled states",
        note: "Inputs and buttons now share the same muted surface.",
        tag: "Done",
        variant: "success",
        assignees: ["Riley Park", "Sam Rivera", "Jordan Blake", "Avery Chen", "Casey Morgan"],
        due: "Done",
      },
    ],
  },
]

function KanbanAssignees({ card }: { card: BoardCard }) {
  const label = card.assignees.length === 1 ? "1 assignee" : card.assignees.length + " assignees"

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
      <UserRound className="size-3.5" aria-hidden="true" />
      {label}
    </span>
  )
}

function KanbanCardView({ card }: { card: BoardCard }) {
  return (
    <Card>
      <CardBody className="space-y-3 p-3">
        <div className="space-y-1">
          <p className="text-sm font-medium text-ink">{card.title}</p>
          <p className="text-xs leading-5 text-ink-muted">{card.note}</p>
        </div>
        <KanbanAssignees card={card} />
      </CardBody>
      <CardFooter className="flex items-center justify-between gap-2 text-xs text-ink-muted">
        <Badge variant={card.variant} type="dot">
          {card.tag}
        </Badge>
        <span className="shrink-0">{card.due}</span>
      </CardFooter>
    </Card>
  )
}

function KanbanDemo() {
  const [board, setBoard] = React.useState(initialBoard)

  return (
    <Kanban
      columns={board}
      onColumnsChange={setBoard}
      renderCard={(card) => {
        return <KanbanCardView card={card} />
      }}
    />
  )
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return String(bytes) + " B"
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
  return (bytes / (1024 * 1024)).toFixed(1) + " MB"
}

function DropzoneDemo() {
  const [files, setFiles] = React.useState<File[]>([])

  const addFiles = (incoming: File[]) => {
    setFiles((current) => {
      return [...current, ...incoming]
    })
  }

  const removeFile = (index: number) => {
    setFiles((current) => {
      return current.filter((_, fileIndex) => {
        return fileIndex !== index
      })
    })
  }

  return (
    <div className="w-full space-y-3">
      <Dropzone accept="image/*,.pdf" onFiles={addFiles} />
      {files.length > 0 && (
        <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
          {files.map((file, index) => {
            return (
              <li key={file.name + file.size + index} className="flex items-center gap-3 px-3 py-2">
                <FileText className="shrink-0 text-ink-muted" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-ink">{file.name}</p>
                  <p className="text-xs text-ink-muted">{formatFileSize(file.size)}</p>
                </div>
                <Button
                  variant="ghost"
                  shape="icon"
                  size="sm"
                  tooltip={"Remove " + file.name}
                  onClick={() => {
                    removeFile(index)
                  }}>
                  <X />
                </Button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export function DragAndDropTab() {
  return (
    <ContentLayout>
      <Section
        title="Sortable list"
        description="Drag a handle to reorder rows. Keyboard users can focus a handle and use the arrow keys."
        splitLayout={false}>
        <SortableListDemo />
      </Section>

      <Section
        title="Kanban board"
        description="Drop a card anywhere in a column to move it. Dropping on another card reorders within that column."
        splitLayout={false}>
        <KanbanDemo />
      </Section>

      <Section
        title="File drop"
        description="Drop files from the desktop or click to browse. The list below mirrors the files the dropzone reported."
        splitLayout={false}>
        <DropzoneDemo />
      </Section>
    </ContentLayout>
  )
}
