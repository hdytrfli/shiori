import { SERVER_EVENTS, type ServerEventName } from "@shiori/shared"
import { Router } from "express"

import type { EventBus } from "@/events/event-bus"
import { fmt } from "@/lib/utils"
import { getAuthUser, requireAuth } from "@/middleware/auth"

function encodeEvent(name: ServerEventName, data: unknown): string {
  const payload = JSON.stringify(data)
  return fmt("event: %s\ndata: %s\n\n", name, payload)
}

export function createEventsRouter(events: EventBus): Router {
  const router = Router()

  router.get("/", requireAuth, (req, res) => {
    getAuthUser(res)

    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache, no-transform")
    res.setHeader("Connection", "keep-alive")
    res.setHeader("X-Accel-Buffering", "no")
    res.flushHeaders()

    res.write("retry: 3000\n\n")
    const readyPayload = JSON.stringify({ ok: true })
    const readyEvent = fmt("event: ready\ndata: %s\n\n", readyPayload)
    res.write(readyEvent)

    const unsubscribe = SERVER_EVENTS.map((name) => {
      return events.on(name, (payload) => {
        const message = encodeEvent(name, payload)
        res.write(message)
      })
    })

    const heartbeat = setInterval(() => {
      res.write(": keep-alive\n\n")
    }, 15_000)

    let closed = false
    const close = () => {
      if (closed) return
      closed = true
      clearInterval(heartbeat)
      for (const stop of unsubscribe) {
        stop()
      }
      res.end()
    }

    req.on("close", close)
    res.on("close", close)
  })

  return router
}
