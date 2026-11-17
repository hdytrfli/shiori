import { API_ROUTES, SERVER_EVENTS, type ServerEventName } from "@shiori/shared"
import { useQueryClient } from "@tanstack/react-query"
import * as React from "react"

import { refreshSession } from "@/lib/http"
import { tokenStore } from "@/lib/token-store"

function isServerEvent(value: string): value is ServerEventName {
  return (SERVER_EVENTS as readonly string[]).includes(value)
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    return window.setTimeout(resolve, ms)
  })
}

async function readStream(
  response: Response,
  onEvent: (event: ServerEventName) => void,
): Promise<void> {
  if (!response.body) return
  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ""

  while (true) {
    const { done, value } = await reader.read()
    if (done) return
    buffer += decoder.decode(value, { stream: true })
    const blocks = buffer.split("\n\n")
    buffer = blocks.pop() ?? ""

    for (const block of blocks) {
      const trimmed = block.trim()
      const isBlank = trimmed === ""
      const isComment = block.startsWith(":")
      if (isBlank || isComment) continue
      let event = "message"
      const data: string[] = []
      const lines = block.split("\n")
      for (const line of lines) {
        const isEventLine = line.startsWith("event:")
        const isDataLine = line.startsWith("data:")
        if (isEventLine) {
          event = line.slice(6).trim()
        } else if (isDataLine) {
          const dataValue = line.slice(5).trim()
          data.push(dataValue)
        }
      }
      const hasData = data.length > 0
      if (!hasData || !isServerEvent(event)) continue
      onEvent(event)
    }
  }
}

export function useServerEvents(): void {
  const queryClient = useQueryClient()

  React.useEffect(() => {
    const controller = new AbortController()

    const handleEvent = (event: ServerEventName) => {
      if (event === "log.appended") {
        void queryClient.invalidateQueries({ queryKey: ["logs"] })
        return
      }
      if (event === "settings.updated") {
        void queryClient.invalidateQueries({ queryKey: ["settings"] })
        return
      }
      if (event === "user.created" || event === "user.updated" || event === "user.deleted") {
        void queryClient.invalidateQueries({ queryKey: ["users"] })
        return
      }
      if (event === "shortcut.updated") {
        void queryClient.invalidateQueries({ queryKey: ["shortcuts"] })
        return
      }
      void queryClient.invalidateQueries({ queryKey: ["books"] })
      void queryClient.invalidateQueries({ queryKey: ["book-stats"] })
    }

    const connect = async () => {
      while (!controller.signal.aborted) {
        const token = tokenStore.getAccess()
        if (!token) return

        try {
          const response = await fetch(API_ROUTES.events, {
            headers: { Authorization: "Bearer " + token },
            signal: controller.signal,
          })

          if (response.status === 401) {
            await refreshSession()
            continue
          }
          if (!response.ok) throw new Error("Event stream failed with " + response.status)

          await readStream(response, handleEvent)
        } catch {
          if (controller.signal.aborted) return
          await delay(2000)
        }
      }
    }

    void connect()

    return () => {
      controller.abort()
    }
  }, [queryClient])
}
