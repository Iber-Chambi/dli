# Build stage
FROM oven/bun:1.3.5-slim AS builder

WORKDIR /app

# Copy package files
COPY package.json ./

# Install dependencies
# El token se inyecta como BuildKit secret: nunca queda en ninguna layer
# Uso: docker build --secret id=npm_token,src=.npmrc .
RUN --mount=type=secret,id=npm_token,target=/root/.npmrc \
    bun install

# Copy source code
COPY . .

# Build Vite app
RUN bun run build

# Production stage
FROM nginx:stable-alpine3.23-slim

# Copy built app from builder
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
