---
description: The image, compose stack, health checks, and redeploy steps.
---

# Deployment

The app ships as one image: the API serves the built web assets from the same origin.

## Image

The root `Dockerfile` builds the monorepo in stages:

1. Install dependencies with the frozen lockfile.
2. Build the shared package, the API, and the web app.
3. Run the API from `apps/api/dist` with `node`.

The container applies pending migrations before starting the server.

## Compose

The deployment compose file lives one level above this repository and runs the `shiori` service next to `torii`.

```yaml
name: projects

services:
  shiori:
    build: ./shiori
    image: shiori:latest
    ports:
      - "8091:8000"
    env_file: ./shiori/.env.production
    environment:
      NODE_ENV: production
      PORT: 8000
      WEB_DIST: /app/apps/web/dist
      DATABASE_URL: file:/app/data/shiori.db
    volumes:
      - ./shiori/data:/app/data
```

- The same stack also runs `torii` on port `8090`.
- Both services expose a healthcheck; `shiori` calls `/api/health`.

## Rebuild and redeploy

```bash
docker compose build shiori
docker compose up -d --force-recreate shiori
docker compose ps
```

Verify the served bundle after deploying:

```bash
curl http://127.0.0.1:8091/api/health
curl http://127.0.0.1:8091/ | grep assets
```

## Notes

- Rebuild after any frontend change; the image contains the compiled assets.
- Never mount `node_modules` into the container.
- Keep secrets in `.env.production`, not in the compose file.
