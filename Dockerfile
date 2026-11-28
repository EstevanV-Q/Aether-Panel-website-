FROM node:20-alpine AS base

# Install pnpm 9
RUN npm install -g pnpm@9

WORKDIR /app

# Step 1: Dependencies cache
COPY package.json pnpm-lock.yaml* ./

# Install dependencies (frozen lockfile for reproducibility)
RUN pnpm install --frozen-lockfile

# Step 2: Source code
COPY . .

# Dar propiedad de /app al usuario 'node' para que Next.js pueda escribir en .next
RUN chown -R node:node /app

# Run as non-root user for security / isolation
USER node

# Default port for Next.js
EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["pnpm", "run", "dev"]
