import type { ServerEventMap, ServerEventName } from "@shiori/shared"
import type { Logger } from "pino"

type Handler<Name extends ServerEventName> = (payload: ServerEventMap[Name]) => void
type AnyHandler = (payload: ServerEventMap[ServerEventName]) => void

export class EventBus {
  private readonly handlers = new Map<ServerEventName, Set<AnyHandler>>()

  constructor(private readonly logger: Logger) {}

  on<Name extends ServerEventName>(event: Name, handler: Handler<Name>): () => void {
    const handlers = this.handlers.get(event) ?? new Set<AnyHandler>()
    handlers.add(handler as AnyHandler)
    this.handlers.set(event, handlers)

    return () => {
      handlers.delete(handler as AnyHandler)
      if (handlers.size === 0) this.handlers.delete(event)
    }
  }

  emit<Name extends ServerEventName>(event: Name, payload: ServerEventMap[Name]): void {
    const handlers = this.handlers.get(event)
    if (!handlers) return
    for (const handler of handlers) {
      try {
        handler(payload)
      } catch (error) {
        this.logger.error({ error, event }, "Event handler failed")
      }
    }
  }
}
