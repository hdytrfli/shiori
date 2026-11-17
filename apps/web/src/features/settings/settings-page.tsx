import { DATE_FORMATS, DATE_FORMAT_LABELS, type AppSettings, type DateFormat } from "@shiori/shared"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { ArrowUpRight } from "lucide-react"
import * as React from "react"

import { DropdownSelect } from "@/components/dropdown"
import { SectionLayout } from "@/components/layout/section-layout"
import { Button, Card, CardBody, CardFooter, Field, Input, Skeleton } from "@/components/ui"
import { useToast } from "@/hooks/use-toast"
import { api } from "@/lib/api"

const dateFormatOptions = DATE_FORMATS.map((value) => {
  return {
    value,
    label: DATE_FORMAT_LABELS[value],
  }
})

export function SettingsPage() {
  const toast = useToast()
  const queryClient = useQueryClient()
  const settingsQuery = useQuery({ queryKey: ["settings"], queryFn: api.settings.get })
  const [form, setForm] = React.useState<AppSettings | null>(null)

  React.useEffect(() => {
    if (settingsQuery.data) setForm(settingsQuery.data)
  }, [settingsQuery.data])

  const save = useMutation({
    mutationFn: (input: AppSettings) => {
      return api.settings.update(input)
    },
    onSuccess: (settings) => {
      setForm(settings)
      void queryClient.invalidateQueries({ queryKey: ["settings"] })
      toast({
        title: "Settings saved",
        description: "Every open session will use the new defaults.",
        tone: "success",
      })
    },
    onError: (error: Error) => {
      return toast({ title: "Could not save settings", description: error.message, tone: "error" })
    },
  })

  if (!form) return <Skeleton className="h-72" />

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    save.mutate(form)
  }

  const update = <Key extends keyof AppSettings>(key: Key, value: AppSettings[Key]) => {
    setForm((current) => {
      return current ? { ...current, [key]: value } : current
    })
  }

  return (
    <form onSubmit={submit}>
      <SectionLayout
        title="Library"
        description="Defaults for the catalog. Changes are stored in SQLite and published to every open session.">
        <div className="space-y-4">
          <Field label="Library name" required>
            <Input
              value={form.libraryName}
              onChange={(event) => {
                return update("libraryName", event.target.value)
              }}
              required
            />
          </Field>
          <Field label="Default page size" hint="Used as the initial catalog page size." required>
            <Input
              type="number"
              min={1}
              max={100}
              value={form.defaultPageSize}
              onChange={(event) => {
                return update("defaultPageSize", Number(event.target.value))
              }}
            />
          </Field>
          <Field label="Borrow limit" hint="Maximum books a member may borrow at once." required>
            <Input
              type="number"
              min={0}
              max={50}
              value={form.borrowLimit}
              onChange={(event) => {
                return update("borrowLimit", Number(event.target.value))
              }}
            />
          </Field>
          <Field
            label="Date format"
            hint="Used across tables, activity, and account details."
            required>
            <DropdownSelect
              value={form.dateFormat}
              onChange={(value) => {
                return update("dateFormat", value as DateFormat)
              }}
              options={dateFormatOptions}
            />
          </Field>
          <div className="flex justify-end pt-1">
            <Button type="submit" isLoading={save.isPending} loadingText="Saving…">
              <ArrowUpRight className="size-4" />
              Save changes
            </Button>
          </div>
        </div>
      </SectionLayout>

      <SectionLayout
        title="Environment"
        description="Infrastructure and secrets are validated from the active environment file."
        divider={false}>
        <Card className="overflow-hidden p-0">
          <CardBody className="border-0 px-5 py-4 text-sm leading-6 text-ink-muted">
            Use <code className="font-mono text-xs text-ink">.env.development</code>,{" "}
            <code className="font-mono text-xs text-ink">.env.test</code>, or{" "}
            <code className="font-mono text-xs text-ink">.env.production</code>. Every required
            value is validated by Zod at startup.
          </CardBody>
          <CardFooter className="flex items-center justify-between border-0 border-t border-line bg-surface-muted px-5 py-2 text-xs text-ink-muted">
            <span>Environment</span>
            <span>Validated at startup</span>
          </CardFooter>
        </Card>
      </SectionLayout>
    </form>
  )
}
