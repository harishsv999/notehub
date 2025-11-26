FROM node:20-alpine AS deps
WORKDIR /usr/src/app

# Copy shared package and install its dependencies
COPY shared/package.json ./shared/package.json
WORKDIR /usr/src/app/shared
RUN npm install

# Copy shared source code
COPY shared/ ./shared/

# Copy frontend package and install dependencies
WORKDIR /usr/src/app
COPY frontend/package.json ./frontend/package.json
COPY frontend/package-lock.json ./frontend/package-lock.json
WORKDIR /usr/src/app/frontend
RUN npm install

FROM node:20-alpine AS builder
WORKDIR /usr/src/app
COPY --from=deps /usr/src/app/shared ./shared
COPY --from=deps /usr/src/app/frontend/node_modules ./frontend/node_modules
COPY frontend/ ./frontend/
WORKDIR /usr/src/app/frontend
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /usr/src/app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ARG FRONTEND_PORT=3000
ENV FRONTEND_PORT=${FRONTEND_PORT}

# Copy shared (needed for runtime if frontend uses it)
COPY --from=builder /usr/src/app/shared ./shared

# Copy frontend build and production dependencies
COPY --from=builder /usr/src/app/frontend/package.json ./frontend/package.json
COPY --from=builder /usr/src/app/frontend/package-lock.json ./frontend/package-lock.json
COPY --from=builder /usr/src/app/frontend/node_modules ./frontend/node_modules
COPY --from=builder /usr/src/app/frontend/.next ./frontend/.next
COPY --from=builder /usr/src/app/frontend/public ./frontend/public
COPY --from=builder /usr/src/app/frontend/src ./frontend/src
COPY --from=builder /usr/src/app/frontend/next.config.ts ./frontend/next.config.ts

WORKDIR /usr/src/app/frontend

EXPOSE ${FRONTEND_PORT}

CMD ["npm", "run", "start"]

