---
description: The typed event bus, logging hooks, and the SSE stream.
---

# Events

Domain changes are published through a typed event bus, persisted by hooks, and streamed to the browser.

## The bus

`EventBus` is generic over `ServerEventMap` from the shared package:

```ts
this.events.emit("book.created", { book })
```

- `on` returns an unsubscribe function.
- A failing handler is logged and does not break the request.
- Services emit only after the database write succeeds.

## Hooks

`registerHooks` in `src/events/hooks.ts` connects domain events to the activity log. For example, `book.deleted` writes a warning entry and then emits `log.appended`.

Hooks are the place for cross-cutting reactions: logging, metrics, or notifications. Keep them out of repositories.

## SSE

`GET /api/v1/events` keeps a `text/event-stream` open:

- `retry: 3000` tells the browser how fast to reconnect.
- A `ready` event confirms the stream is open.
- Every `SERVER_EVENTS` entry is forwarded as `event: <name>` and a JSON payload.
- A comment heartbeat is written every 15 seconds.
- The stream unsubscribes and ends when the request closes.

The web app listens with `useServerEvents`, which ignores unknown names and invalidates the matching React Query keys.

## Add an event

1. Add the name and payload to `SERVER_EVENTS` and `ServerEventMap` in `packages/shared/src/events.ts`.
2. Emit it from the service that performs the change.
3. React in `events/hooks.ts` if it should appear in the activity log.
4. Invalidate the affected query keys in `apps/web/src/hooks/use-server-events.ts`.
