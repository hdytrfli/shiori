import { Search, X } from "lucide-react"
import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { useFieldState } from "@/hooks/use-field-state"
import { cn } from "@/lib/format"

const hasErrorInput = "border-rose-600"

const inputStyles = tv({
  base: cn(
    "shiori-field shiori-readonly",
    "disabled:border-transparent disabled:bg-surface-muted disabled:text-ink-muted",
    "relative block h-10 w-full min-w-0 appearance-none truncate transition",
    "file:-my-2 file:-ml-3 file:cursor-pointer file:rounded-l-md file:rounded-r-none",
    "file:border-0",
    "file:border-solid file:border-line file:px-3 file:py-2 file:outline-none",
    "file:bg-surface-muted file:text-ink-muted file:hover:bg-surface-muted",
    "[&::--webkit-search-cancel-button]:hidden [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
  ),
  variants: {
    hasError: { true: hasErrorInput },
    enableStepper: {
      false:
        "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
    },
  },
})

type InputProps = React.ComponentProps<"input"> &
  VariantProps<typeof inputStyles> & {
    inputClassName?: string
    leadingIcon?: React.ReactNode
    trailingIcon?: React.ReactNode
    onClear?: () => void
  }

export function Input({
  className,
  inputClassName,
  hasError,
  enableStepper = true,
  leadingIcon,
  trailingIcon,
  onClear,
  onChange,
  type,
  disabled,
  readOnly,
  ref,
  ...props
}: InputProps) {
  const fieldState = useFieldState()
  const invalid = hasError ?? fieldState?.invalid ?? false
  const describedBy = props["aria-describedby"] ?? fieldState?.errorId
  const ariaInvalid = props["aria-invalid"] ?? (invalid ? true : undefined)
  const [searchValue, setSearchValue] = React.useState(
    String(props.value ?? props.defaultValue ?? ""),
  )
  const inputRef = React.useRef<HTMLInputElement>(null)
  const isSearch = type === "search"
  const isControlled = props.value !== undefined
  const currentSearchValue = isControlled ? String(props.value) : searchValue
  const showClear = !disabled && !readOnly && isSearch && currentSearchValue.length > 0
  const hasLeadingIcon = isSearch || Boolean(leadingIcon)
  const hasTrailingIcon = Boolean(trailingIcon)

  const setRef = (element: HTMLInputElement | null) => {
    inputRef.current = element
    if (typeof ref === "function") {
      ref(element)
    } else if (ref) {
      ref.current = element
    }
  }

  const clearSearch = () => {
    if (!isControlled) {
      if (inputRef.current) inputRef.current.value = ""
      setSearchValue("")
    }
    onClear?.()
  }

  return (
    <div className={cn("relative w-full", className)} inert={readOnly ? true : undefined}>
      <input
        ref={setRef}
        type={type}
        disabled={disabled}
        readOnly={readOnly}
        onChange={(event) => {
          if (!isControlled) setSearchValue(event.target.value)
          onChange?.(event)
        }}
        className={cn(
          inputStyles({
            hasError: invalid,
            enableStepper,
          }),
          {
            "pl-8": hasLeadingIcon,
            "pr-10": hasTrailingIcon,
          },
          inputClassName,
        )}
        {...props}
        aria-invalid={ariaInvalid}
        aria-describedby={describedBy}
      />
      {isSearch ? (
        showClear ? (
          <button
            type="button"
            aria-label="Clear search"
            data-input-action
            className={cn(
              "absolute bottom-0 left-2 flex h-full items-center",
              "text-ink-muted transition-colors hover:text-ink",
            )}
            onClick={clearSearch}>
            <X className="shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <div
            className={cn(
              "pointer-events-none absolute bottom-0 left-2 flex h-full items-center justify-center",
              "text-ink-muted",
            )}>
            <Search className="shrink-0" aria-hidden="true" />
          </div>
        )
      ) : (
        leadingIcon && (
          <div
            className={cn(
              "pointer-events-none absolute bottom-0 left-2 flex h-full items-center justify-center",
              "text-ink-muted",
            )}>
            {leadingIcon}
          </div>
        )
      )}
      {trailingIcon && (
        <div
          aria-disabled={disabled || readOnly ? true : undefined}
          className={cn(
            "absolute right-0 bottom-0 flex h-full items-center justify-center px-3",
            "text-ink-muted",
            { "shiori-disabled-soft": disabled || readOnly },
          )}>
          {trailingIcon}
        </div>
      )}
    </div>
  )
}
