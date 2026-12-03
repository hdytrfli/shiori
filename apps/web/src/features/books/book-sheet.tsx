import {
  BOOK_STATUSES,
  BOOK_STATUS_LABELS,
  type Book,
  type BookStatus,
  type CreateBookInput,
} from "@shiori/shared"
import { ArrowUpRight, MoreHorizontal, Trash2 } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { RatingInput } from "@/components/controls/rating"
import { DropdownSelect } from "@/components/forms/dropdown-select"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { FormGrid } from "@/components/layout/form-grid"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerForm,
  DrawerHeader,
  DrawerTitle,
} from "@/components/overlays/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"

const statusDot: Record<BookStatus, string> = {
  available: "bg-emerald-500",
  borrowed: "bg-sky-500",
  lost: "bg-rose-600",
  archived: "bg-subtle",
}

const statusOptions = BOOK_STATUSES.map((status) => {
  return {
    value: status,
    label: BOOK_STATUS_LABELS[status],
    icon: <span className={"size-1.5 rounded-full " + statusDot[status]} />,
  }
})

interface FormState {
  title: string
  author: string
  isbn: string
  status: BookStatus
  publishedYear: string
  rating: string
}

const emptyForm: FormState = {
  title: "",
  author: "",
  isbn: "",
  status: "available",
  publishedYear: "",
  rating: "0",
}

export function BookSheet({
  open,
  onOpenChange,
  book,
  pending,
  deleting = false,
  onDelete,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  book: Book | null
  pending: boolean
  deleting?: boolean
  onDelete?: () => void
  onSubmit: (input: CreateBookInput) => void
}) {
  const [form, setForm] = React.useState<FormState>(emptyForm)

  React.useEffect(() => {
    if (!open) return
    if (!book) {
      setForm(emptyForm)
      return
    }
    setForm({
      title: book.title,
      author: book.author,
      isbn: book.isbn ?? "",
      status: book.status,
      publishedYear: book.publishedYear === null ? "" : String(book.publishedYear),
      rating: String(book.rating),
    })
  }, [book, open])

  const update = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setForm((current) => {
      return { ...current, [key]: value }
    })
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const publishedYearText = form.publishedYear.trim()
    const publishedYear = publishedYearText === "" ? null : Number(publishedYearText)
    const isbn = form.isbn.trim()
    onSubmit({
      title: form.title.trim(),
      author: form.author.trim(),
      isbn: isbn === "" ? null : isbn,
      status: form.status,
      publishedYear,
      rating: Number(form.rating),
    })
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent size="xl">
        <DrawerHeader>
          <DrawerTitle>{book ? "Edit book" : "Add a book"}</DrawerTitle>
        </DrawerHeader>
        <DrawerForm onSubmit={submit}>
          <DrawerBody>
            <FormGrid>
              <Field label="Title" required span="full">
                <Input
                  value={form.title}
                  onChange={(event) => {
                    return update("title", event.target.value)
                  }}
                  required
                />
              </Field>
              <Field label="Author" required span="full">
                <Input
                  value={form.author}
                  onChange={(event) => {
                    return update("author", event.target.value)
                  }}
                  required
                />
              </Field>
              <Field label="ISBN" hint="Optional">
                <Input
                  value={form.isbn}
                  onChange={(event) => {
                    return update("isbn", event.target.value)
                  }}
                />
              </Field>
              <Field label="Published year" hint="Optional">
                <Input
                  type="number"
                  min={0}
                  max={3000}
                  value={form.publishedYear}
                  onChange={(event) => {
                    return update("publishedYear", event.target.value)
                  }}
                />
              </Field>
              <Field label="Status">
                <DropdownSelect
                  value={form.status}
                  onChange={(value) => {
                    return update("status", value)
                  }}
                  options={statusOptions}
                />
              </Field>
              <Field label="Rating">
                <RatingInput
                  value={Number(form.rating)}
                  onChange={(value) => {
                    return update("rating", String(value))
                  }}
                />
              </Field>
            </FormGrid>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button type="button" variant="secondary" disabled={pending || deleting}>
                Cancel
              </Button>
            </DrawerClose>
            <Button type="submit" isLoading={pending} loadingText="Saving…">
              <ArrowUpRight />
              {book ? "Save changes" : "Add book"}
            </Button>
            {book && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="ghost" shape="icon" tooltip="More book actions">
                    <MoreHorizontal />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  footer={
                    <DropdownMenuFooter>Removes the book from the catalog.</DropdownMenuFooter>
                  }>
                  <DropdownMenuItem
                    icon={<Trash2 />}
                    tone="danger"
                    disabled={deleting}
                    onSelect={onDelete}>
                    {deleting ? "Deleting…" : "Delete book"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </DrawerFooter>
        </DrawerForm>
      </DrawerContent>
    </Drawer>
  )
}
