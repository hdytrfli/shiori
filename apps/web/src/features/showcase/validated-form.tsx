import * as React from "react"
import { Controller, useForm } from "react-hook-form"

import {
  Button,
  Combobox,
  DropdownSelect,
  Field,
  FormGrid,
  Input,
  MultiSelect,
  OptionCard,
  RadioGroup,
  Switch,
  Textarea,
} from "@/components"
import { FormPreviewContext } from "@/features/showcase/form-preview"
import { useToast } from "@/hooks/use-toast"

interface ProjectFormValues {
  name: string
  owner: string
  reference: string
  startYear: string
  status: string
  labels: string[]
  description: string
  visibility: string
  featured: boolean
}

const ownerOptions = [
  { value: "avery-chen", label: "Avery Chen" },
  { value: "jordan-blake", label: "Jordan Blake" },
  { value: "riley-park", label: "Riley Park" },
  { value: "sam-rivera", label: "Sam Rivera" },
]

const statusOptions = [
  { value: "", label: "Choose a status" },
  { value: "draft", label: "Draft" },
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
]

const labelOptions = [
  { value: "design", label: "Design" },
  { value: "engineering", label: "Engineering" },
  { value: "marketing", label: "Marketing" },
  { value: "research", label: "Research" },
]

export function ValidatedFormExample() {
  const toast = useToast()
  const previewState = React.useContext(FormPreviewContext)
  const {
    register,
    control,
    handleSubmit,
    reset,
    trigger,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormValues>({
    defaultValues: {
      name: "",
      owner: "",
      reference: "",
      startYear: "",
      status: "",
      labels: [],
      description: "",
      visibility: "",
      featured: false,
    },
  })

  React.useEffect(() => {
    if (previewState === "filled") {
      reset({
        name: "Project Atlas",
        owner: "avery-chen",
        reference: "PRJ-2041",
        startYear: "2026",
        status: "active",
        labels: ["design", "engineering"],
        description:
          "A cross-functional initiative covering discovery, delivery, and launch across the next two quarters.",
        visibility: "public",
        featured: true,
      })
      return
    }

    if (previewState === "empty" || previewState === "default") {
      reset()
      return
    }

    if (previewState === "error") {
      void trigger()
      return
    }

    clearErrors()
  }, [previewState, reset, trigger, clearErrors])

  const onSubmit = async (values: ProjectFormValues) => {
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 500)
    })
    toast({
      title: "Project saved",
      description: values.name + " was created.",
      tone: "success",
    })
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-xl space-y-4">
      <FormGrid>
        <Field label="Name" required error={errors.name?.message}>
          <Input
            {...register("name", {
              required: "Enter a name.",
              minLength: { value: 2, message: "Use at least two characters." },
            })}
          />
        </Field>
        <Field label="Owner" required error={errors.owner?.message}>
          <Controller
            control={control}
            name="owner"
            rules={{ required: "Choose an owner." }}
            render={({ field }) => {
              return (
                <Combobox
                  value={field.value}
                  onChange={field.onChange}
                  options={ownerOptions}
                  placeholder="Choose an owner"
                />
              )
            }}
          />
        </Field>
        <Field
          label="Reference"
          hint="Format: PRJ-1234."
          required
          error={errors.reference?.message}>
          <Input
            {...register("reference", {
              required: "Enter a reference.",
              pattern: {
                value: /^PRJ-\d{4}$/,
                message: "Use the format PRJ-1234.",
              },
            })}
          />
        </Field>
        <Field label="Start year" error={errors.startYear?.message}>
          <Input
            type="number"
            {...register("startYear", {
              required: "Enter a start year.",
              validate: (value) => {
                const year = Number(value)
                if (Number.isNaN(year) || year < 1900 || year > 2100) {
                  return "Use a year between 1900 and 2100."
                }
                return true
              },
            })}
          />
        </Field>
        <Field label="Status" required error={errors.status?.message}>
          <Controller
            control={control}
            name="status"
            rules={{ required: "Choose a status." }}
            render={({ field }) => {
              return (
                <DropdownSelect
                  value={field.value}
                  onChange={field.onChange}
                  options={statusOptions}
                />
              )
            }}
          />
        </Field>
        <Field label="Labels" required error={errors.labels?.message}>
          <Controller
            control={control}
            name="labels"
            rules={{
              validate: (value) => {
                return value.length > 0 || "Select at least one label."
              },
            }}
            render={({ field }) => {
              return (
                <MultiSelect
                  value={field.value}
                  onChange={field.onChange}
                  options={labelOptions}
                  placeholder="Choose labels"
                />
              )
            }}
          />
        </Field>
        <Field
          full
          label="Description"
          hint="Visible to team members only."
          required
          error={errors.description?.message}>
          <Textarea
            rows={3}
            {...register("description", {
              required: "Add a short description.",
              minLength: { value: 10, message: "Use at least ten characters." },
            })}
          />
        </Field>
        <Field full label="Visibility" required group error={errors.visibility?.message}>
          <Controller
            control={control}
            name="visibility"
            rules={{ required: "Choose who can see this project." }}
            render={({ field }) => {
              return (
                <RadioGroup
                  value={field.value}
                  onValueChange={field.onChange}
                  className="grid gap-2 sm:grid-cols-2">
                  <OptionCard
                    control="radio"
                    value="public"
                    checked={field.value === "public"}
                    onChange={() => {
                      return field.onChange("public")
                    }}
                    title="Public"
                    description="Everyone with access can view it."
                  />
                  <OptionCard
                    control="radio"
                    value="restricted"
                    checked={field.value === "restricted"}
                    onChange={() => {
                      return field.onChange("restricted")
                    }}
                    title="Restricted"
                    description="Only administrators can view it."
                  />
                </RadioGroup>
              )
            }}
          />
        </Field>
        <Field full label="Featured" error={errors.featured?.message}>
          <Controller
            control={control}
            name="featured"
            rules={{
              validate: (value) => {
                if (previewState !== "error") return true
                return value || "Feature this project to continue."
              },
            }}
            render={({ field }) => {
              return (
                <label className="flex items-center gap-2 text-sm text-ink">
                  <Switch checked={field.value} onChange={field.onChange} />
                  Show this project on the overview
                </label>
              )
            }}
          />
        </Field>
      </FormGrid>
      <div className="flex justify-end pt-1">
        <Button type="submit" isLoading={isSubmitting} loadingText="Saving…">
          Save project
        </Button>
      </div>
    </form>
  )
}
