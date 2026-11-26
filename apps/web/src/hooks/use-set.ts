import * as React from "react"

export interface SetState<T> {
  values: Set<T>
  size: number
  has: (value: T) => boolean
  add: (value: T) => void
  remove: (value: T) => void
  toggle: (value: T) => void
  replace: (values: Iterable<T>) => void
  clear: () => void
}

export function useSet<T = string>(initial?: Iterable<T>): SetState<T> {
  const [values, setValues] = React.useState<Set<T>>(() => {
    return new Set(initial)
  })

  const add = React.useCallback((value: T) => {
    setValues((current) => {
      if (current.has(value)) return current
      const next = new Set(current)
      next.add(value)
      return next
    })
  }, [])

  const remove = React.useCallback((value: T) => {
    setValues((current) => {
      if (!current.has(value)) return current
      const next = new Set(current)
      next.delete(value)
      return next
    })
  }, [])

  const toggle = React.useCallback((value: T) => {
    setValues((current) => {
      const next = new Set(current)
      if (next.has(value)) next.delete(value)
      else next.add(value)
      return next
    })
  }, [])

  const replace = React.useCallback((next: Iterable<T>) => {
    setValues(new Set(next))
  }, [])

  const clear = React.useCallback(() => {
    setValues((current) => {
      return current.size === 0 ? current : new Set()
    })
  }, [])

  const has = React.useCallback(
    (value: T) => {
      return values.has(value)
    },
    [values],
  )

  return { values, size: values.size, has, add, remove, toggle, replace, clear }
}
