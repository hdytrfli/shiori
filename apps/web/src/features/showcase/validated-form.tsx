import * as React from "react"
import { useForm } from "react-hook-form"

import { Button, Field, Input } from "@/components"
import { useToast } from "@/hooks/use-toast"

interface BookFormValues {
  title: string
  author: string
  isbn: string
  publishedYear: string
}

export function ValidatedFormExample() {
  const toast = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookFormValues>({
    defaultValues: {
      title: "",
      author: "",
      isbn: "",
      publishedYear: "",
    },
  })

  const onSubmit = async (values: BookFormValues) => {
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 500)
    })
    toast({
      title: "Book saved",
      description: values.title + " was added to the catalog.",
      tone: "success",
    })
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md space-y-4">
      <Field label="Title" required error={errors.title?.message}>
        <Input {...register("title", { required: "Enter a title." })} />
      </Field>
      <Field label="Author" required error={errors.author?.message}>
        <Input {...register("author", { required: "Enter an author." })} />
      </Field>
      <Field label="ISBN" hint="10 or 13 digits." required error={errors.isbn?.message}>
        <Input
          {...register("isbn", {
            required: "Enter an ISBN.",
            pattern: {
              value: /^\d{10}$|^\d{13}$/,
              message: "Use 10 or 13 digits.",
            },
          })}
        />
      </Field>
      <Field label="Published year" error={errors.publishedYear?.message}>
        <Input
          type="number"
          {...register("publishedYear", {
            required: "Enter a published year.",
            validate: (value) => {
              const year = Number(value)
              if (Number.isNaN(year) || year < 0 || year > 2100) {
                return "Use a year between 0 and 2100."
              }
              return true
            },
          })}
        />
      </Field>
      <div className="flex justify-end pt-1">
        <Button type="submit" isLoading={isSubmitting} loadingText="Saving…">
          Save book
        </Button>
      </div>
    </form>
  )
}
