
FROM node:24.14.0-alpine AS base

# Enable pnpm through Corepack
# (see package.json => "packageManager" for version resolution)
# Read https://corepack.org/#What%20is 
RUN npm install -g corepack
RUN corepack enable

WORKDIR /app

# -------------------------
# Dependencies
# -------------------------
FROM base AS dependencies

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY patches ./patches

RUN pnpm ci

# -------------------------
# Build
# -------------------------
FROM base AS build

COPY --from=dependencies /app/node_modules ./node_modules
COPY . .

RUN pnpx prisma@7.10.1 generate --schema ./prisma
RUN pnpm build

# Remove development dependencies
RUN pnpm prune --prod

# -------------------------
# Production
# -------------------------
FROM node:24.14.0-alpine AS production

ENV NODE_ENV=production

WORKDIR /app

# Copy production dependencies
COPY --from=build /app/node_modules ./node_modules

# Copy package metadata
COPY --from=build /app/package.json ./package.json

# Copy compiled application
COPY --from=build /app/dist ./dist

# Copy Prisma files
COPY --from=build /app/generated ./generated

# Include Prisma's runtime migration configuration and migration history
COPY --from=build /app/prisma7.config.ts ./prisma7.config.ts
COPY --from=build /app/prisma/migrations ./prisma/migrations

# Run as non-root user
USER node

EXPOSE 5500

CMD ["sh", "-c", "./node_modules/.bin/prisma migrate deploy --config ./prisma7.config.ts && exec node dist/main.js"]
