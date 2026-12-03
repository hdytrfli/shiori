import * as React from "react"

type UseStepperOptions = {
  steps: string[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  collapsible?: boolean
}

export function useStepper({
  steps,
  value,
  defaultValue,
  onValueChange,
  collapsible = false,
}: UseStepperOptions) {
  let initialValue = defaultValue
  if (initialValue === undefined) initialValue = steps[0]
  if (initialValue === undefined) initialValue = ""

  const controlled = value !== undefined
  const [internalValue, setInternalValue] = React.useState(initialValue)
  const currentValue = controlled ? value : internalValue
  const [expanded, setExpanded] = React.useState<string | null>(collapsible ? currentValue : null)
  const previousValue = React.useRef(currentValue)

  React.useEffect(() => {
    if (!collapsible) return
    if (previousValue.current === currentValue) return
    previousValue.current = currentValue
    setExpanded(currentValue)
  }, [collapsible, currentValue])

  const setValue = (next: string) => {
    if (!controlled) setInternalValue(next)
    if (onValueChange) onValueChange(next)
  }

  const select = (next: string) => {
    if (collapsible && next === currentValue) {
      setExpanded((current) => {
        return current === next ? null : next
      })
      return
    }
    setValue(next)
    if (collapsible) setExpanded(next)
  }

  return {
    value: currentValue,
    expanded: collapsible ? expanded : null,
    select,
  }
}
