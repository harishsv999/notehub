FROM node:20-alpine AS base

WORKDIR /usr/src/app

# Copy package.json files first for better layer caching
COPY shared/package.json ./shared/package.json
COPY services/user-service/package.json ./services/user-service/package.json

# Install service dependencies in service directory
WORKDIR /usr/src/app/services/user-service
RUN npm install --omit=dev express

# Copy source code
WORKDIR /usr/src/app
COPY shared/ ./shared/
COPY services/user-service/ ./services/user-service/

# Install shared dependencies (dotenv) in shared directory AFTER copying source
# This ensures dotenv is available when shared/config/services.config.js requires it
WORKDIR /usr/src/app/shared
RUN npm install --omit=dev dotenv

WORKDIR /usr/src/app/services/user-service

ENV NODE_ENV=production
ARG USER_SERVICE_PORT=6005
ENV USER_SERVICE_PORT=${USER_SERVICE_PORT}

# Set NODE_PATH to help resolve modules from shared directory
ENV NODE_PATH=/usr/src/app:/usr/src/app/shared:/usr/src/app/services/user-service

EXPOSE ${USER_SERVICE_PORT}

CMD ["node", "index.js"]
