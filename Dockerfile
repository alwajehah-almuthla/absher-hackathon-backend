# syntax=docker/dockerfile:1
FROM oven/bun:1.2-debian AS build
WORKDIR /app

COPY bun.lock package.json ./
RUN bun install --frozen-lockfile --production --verbose
COPY . .

# Runtime stage
FROM oven/bun:1.2-slim AS runner
ENV NODE_ENV=production
WORKDIR /app

RUN mkdir -p logs
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/src ./src
COPY --from=build /app/package.json ./
COPY --from=build /app/tsconfig.json ./

EXPOSE 3333
CMD ["bun", "run", "src/index.ts"]