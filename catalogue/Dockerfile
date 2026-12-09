FROM node:24.22.3-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies using pnpm
COPY catalogue/package.json catalogue/pnpm-lock.yaml ./
RUN corepack enable pnpm && pnpm install --frozen-lockfile

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app/catalogue
COPY --from=deps /app/node_modules ./node_modules
COPY catalogue/ ./
# Shared plugin data, read at build time
COPY data /app/data

ENV NEXT_TELEMETRY_DISABLED=1

RUN corepack enable pnpm && pnpm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Set the correct permission for precompiled app
COPY --from=builder --chown=nextjs:nodejs /app/catalogue/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/catalogue/.next/static ./.next/static

USER nextjs

EXPOSE 3000

# server.js is created by next build from the standalone output
CMD ["node", "server.js"]
