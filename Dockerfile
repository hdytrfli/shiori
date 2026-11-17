# Build stage
FROM node:22-alpine AS build
RUN corepack enable && corepack prepare pnpm@11.5.1 --activate
WORKDIR /app

# Install dependencies first for layer caching
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
COPY packages/shared/package.json packages/shared/package.json
RUN pnpm install --frozen-lockfile

# Build API and web
COPY . .
RUN pnpm build

# Runtime stage
FROM node:22-alpine AS runtime
RUN corepack enable && corepack prepare pnpm@11.5.1 --activate
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8000
ENV WEB_DIST=/app/apps/web/dist
COPY --from=build /app /app

# Persistent libSQL database directory
RUN mkdir -p /app/data
EXPOSE 8000
CMD ["sh", "-c", "pnpm --filter @shiori/api db:migrate && node apps/api/dist/index.js"]
