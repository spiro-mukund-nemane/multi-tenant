FROM oven/bun:1.2.14 AS builder

WORKDIR /app

COPY . .

RUN bun install --frozen-lockfile --production

RUN bun build ./src/index.ts --compile --external pg --outfile ./dist/app

FROM ubuntu:25.10 AS runtime

COPY --from=builder /app/dist/app /app

COPY --from=builder /app/node_modules /node_modules

CMD [ "/app" ]
