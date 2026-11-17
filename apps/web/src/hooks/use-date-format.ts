import { DEFAULT_SETTINGS, type DateFormat } from "@shiori/shared"
import { useQuery } from "@tanstack/react-query"

import { api } from "@/lib/api"
import { formatDate, formatDateTime } from "@/lib/date"

export function useDateFormat() {
  const settingsQuery = useQuery({ queryKey: ["settings"], queryFn: api.settings.get })
  const dateFormat: DateFormat = settingsQuery.data?.dateFormat ?? DEFAULT_SETTINGS.dateFormat

  return {
    dateFormat,
    formatDate: (value: string | Date) => {
      return formatDate(value, dateFormat)
    },
    formatDateTime: (value: string | Date) => {
      return formatDateTime(value, dateFormat)
    },
  }
}
