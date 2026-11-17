import { LOG_LEVELS, LOG_LEVEL_LABELS, type LogLevel, type LogRow } from "@shiori/shared"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { ScrollText } from "lucide-react"
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs"
import * as React from "react"

import { DataTable } from "@/components/data-table/data-table"
import { PageLayout } from "@/components/layout/page-layout"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/tremor/drawer"
import { Button, Card, CardBody, CardFooter, Switch } from "@/components/ui"
import { logColumns } from "@/features/logs/columns"
import { useDateFormat } from "@/hooks/use-date-format"
import { useToast } from "@/hooks/use-toast"
import { api } from "@/lib/api"
import { cn } from "@/lib/format"
import { parseAsCommaList } from "@/lib/nuqs"

function formatJson(value: string | null): string | null {
  if (!value) return null
  try {
    const parsed = JSON.parse(value)
    return JSON.stringify(parsed, null, 2)
  } catch {
    return value
  }
}

export function LogsPage() {
  const toast = useToast()
  const { formatDateTime } = useDateFormat()
  const queryClient = useQueryClient()
  const [query, setQuery] = useQueryStates(
    {
      level: parseAsCommaList(),
      keyword: parseAsString.withDefault(""),
      page: parseAsInteger.withDefault(1),
      size: parseAsInteger.withDefault(20),
    },
    { history: "replace", scroll: false },
  )
  const [selectedLog, setSelectedLog] = React.useState<LogRow | null>(null)
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [wrap, setWrap] = React.useState(true)
  const deferredSearch = React.useDeferredValue(query.keyword)
  const levels = query.level.filter((value): value is LogLevel => {
    return (LOG_LEVELS as readonly string[]).includes(value)
  })

  const logsQuery = useQuery({
    queryKey: ["logs", levels, deferredSearch, query.page, query.size],
    queryFn: () => {
      return api.logs.list({
        level: levels,
        keyword: deferredSearch,
        page: query.page,
        size: query.size,
      })
    },
    placeholderData: (previous) => {
      return previous
    },
  })

  const removeMany = useMutation({
    mutationFn: (ids: number[]) => {
      return api.logs.delete(ids)
    },
    onSuccess: () => {
      setSelected(new Set())
      void queryClient.invalidateQueries({ queryKey: ["logs"] })
      toast({
        title: "Selected events deleted",
        description: "The selected events were removed from the activity log.",
        tone: "success",
      })
    },
    onError: (error: Error) => {
      return toast({ title: "Could not delete events", description: error.message, tone: "error" })
    },
  })

  const detail = selectedLog?.detail ?? selectedLog?.message ?? ""

  return (
    <PageLayout
      eyebrow="Activity"
      title="Every action, accounted for."
      description="Follow catalog changes, settings updates, and account events. Open any event to inspect its full JSON context.">
      <DataTable
        data={logsQuery.data}
        columns={logColumns({ formatDateTime })}
        getRowId={(log) => {
          return String(log.id)
        }}
        loading={logsQuery.isLoading}
        error={logsQuery.error}
        onRetry={() => {
          return void logsQuery.refetch()
        }}
        search={query.keyword}
        searchPlaceholder="Search events…"
        onSearchChange={(value) => {
          void setQuery({ keyword: value, page: 1 })
          setSelected(new Set())
        }}
        filters={[
          {
            id: "level",
            label: "Level",
            options: LOG_LEVELS.map((level) => {
              return {
                value: level,
                label: LOG_LEVEL_LABELS[level],
              }
            }),
            value: levels,
            onChange: (value) => {
              void setQuery({ level: value, page: 1 })
              setSelected(new Set())
            },
          },
        ]}
        sort=""
        direction="desc"
        onSortChange={() => {
          return undefined
        }}
        page={query.page - 1}
        size={query.size}
        onPageChange={(next) => {
          void setQuery({ page: next + 1 })
          setSelected(new Set())
        }}
        onPageSizeChange={(size) => {
          void setQuery({ size, page: 1 })
          setSelected(new Set())
        }}
        selected={selected}
        onSelectedChange={setSelected}
        onRowClick={(log) => {
          return setSelectedLog(log)
        }}
        bulkActions={[
          {
            label: "Delete",
            shortcut: "d",
            disabled: removeMany.isPending,
            onAction: () => {
              const confirmed = window.confirm("Delete " + selected.size + " selected event(s)?")
              if (!confirmed) return
              const ids = [...selected].map(Number)
              removeMany.mutate(ids)
            },
          },
        ]}
        emptyIcon={ScrollText}
        emptyTitle="No events found"
        emptyDescription="Try changing the filters or clearing the search."
      />

      <Drawer
        open={selectedLog !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedLog(null)
        }}>
        <DrawerContent className="sm:max-w-2xl">
          <DrawerHeader>
            <DrawerTitle>Log #{selectedLog?.id}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody className="-mx-6 space-y-4 overflow-y-auto border-t border-line px-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="text-xs font-medium text-ink-muted">Time</div>
                <p className="mt-1 text-xs text-ink">
                  {selectedLog ? formatDateTime(selectedLog.createdAt) : ""}
                </p>
              </div>
              <div>
                <div className="text-xs font-medium text-ink-muted">Level</div>
                <p className="mt-1 text-xs text-ink capitalize">
                  {selectedLog?.level.toLowerCase()}
                </p>
              </div>
              <div>
                <div className="text-xs font-medium text-ink-muted">Source</div>
                <p className="mt-1 font-mono text-xs break-all text-ink">{selectedLog?.source}</p>
              </div>
              <div>
                <div className="text-xs font-medium text-ink-muted">Actor</div>
                <p className="mt-1 text-xs text-ink">{selectedLog?.actor ?? "system"}</p>
              </div>
            </div>

            <Card className="flex max-h-svh min-w-0 flex-col overflow-hidden p-0">
              <CardBody className="flex min-h-0 flex-1 flex-col border-0 px-4 pt-4 pb-4">
                <pre
                  className={cn(
                    "min-h-0 flex-1 overflow-y-auto font-mono text-xs leading-5 text-ink",
                    wrap ? "break-words whitespace-pre-wrap" : "overflow-x-auto whitespace-pre",
                  )}>
                  {formatJson(detail) ?? detail}
                </pre>
              </CardBody>
              <CardFooter className="flex items-center justify-between border-0 border-t border-line bg-surface-muted px-4 py-2 text-xs font-medium text-ink-muted">
                Message
                <label className="flex items-center gap-2">
                  Wrap
                  <Switch checked={wrap} onChange={setWrap} />
                </label>
              </CardFooter>
            </Card>

            {selectedLog?.context && (
              <Card className="flex min-w-0 flex-col overflow-hidden p-0">
                <CardBody className="border-0 px-4 pt-4 pb-4">
                  <pre className="font-mono text-xs leading-5 break-words whitespace-pre-wrap text-ink">
                    {formatJson(selectedLog.context)}
                  </pre>
                </CardBody>
                <CardFooter className="border-0 border-t border-line bg-surface-muted px-4 py-2 text-xs font-medium text-ink-muted">
                  Context
                </CardFooter>
              </Card>
            )}
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button type="button" variant="secondary">
                Close
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </PageLayout>
  )
}
