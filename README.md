## NoteHub – Local Development

### 1. Configure environment ports
- Create a `.env` file in the repo root (git-ignored) with the ports you want, e.g.:
  ```
  FRONTEND_PORT=3000
  API_GATEWAY_PORT=5000
  AUTH_SERVICE_PORT=6001
  USER_SERVICE_PORT=6005
  NOTES_SERVICE_PORT=6002
  PRODUCT_SERVICE_PORT=6003
  ORDER_SERVICE_PORT=6004
  ```
- Every workspace (frontend + microservices) and the Docker setup read from this single file automatically.

### 2. Install dependencies
```bash
npm install
```
Runs workspace installs for `frontend`, `services/*`, and `shared`.

### 3. Start individual services
- Auth service: `npm run dev:auth`
- User service: `npm run dev:user`
- Frontend: `npm run dev --workspace=frontend`

Each service boots on the port defined in `.env`. If a port is missing, the process exits with a helpful error.

### 4. Docker Commands

#### Run All Services Together (Recommended)
```bash
# Build and start all services
docker compose up --build

# Start in detached mode (background)
docker compose up -d --build

# Stop all services
docker compose down

# Stop and remove volumes
docker compose down -v

# View logs for all services
docker compose logs -f

# View logs for a specific service
docker compose logs -f auth-service
docker compose logs -f user-service
docker compose logs -f frontend
```

#### Run Individual Services with Docker Compose
```bash
# Build and start only auth-service
docker compose up --build auth-service

# Build and start only user-service
docker compose up --build user-service

# Build and start only frontend
docker compose up --build frontend

# Start specific service in detached mode
docker compose up -d --build auth-service

# Stop specific service
docker compose stop auth-service

# View logs for specific service
docker compose logs -f auth-service
```

#### Run Individual Services with Docker Commands (Advanced)
```bash
# Build auth-service image
docker build \
  --build-arg AUTH_SERVICE_PORT=${AUTH_SERVICE_PORT:-6001} \
  -f services/auth-service/Dockerfile \
  -t notehub-auth-service:latest \
  .

# Run auth-service container
docker run -d \
  --name auth-service \
  --env-file .env \
  -p ${AUTH_SERVICE_PORT:-6001}:${AUTH_SERVICE_PORT:-6001} \
  --network notehub \
  notehub-auth-service:latest

# Build user-service image
docker build \
  --build-arg USER_SERVICE_PORT=${USER_SERVICE_PORT:-6005} \
  -f services/user-service/Dockerfile \
  -t notehub-user-service:latest \
  .

# Run user-service container
docker run -d \
  --name user-service \
  --env-file .env \
  -p ${USER_SERVICE_PORT:-6005}:${USER_SERVICE_PORT:-6005} \
  --network notehub \
  notehub-user-service:latest

# Build frontend image
docker build \
  --build-arg FRONTEND_PORT=${FRONTEND_PORT:-3000} \
  -f frontend/Dockerfile \
  -t notehub-frontend:latest \
  .

# Run frontend container
docker run -d \
  --name frontend \
  --env-file .env \
  -p ${FRONTEND_PORT:-3000}:${FRONTEND_PORT:-3000} \
  --network notehub \
  notehub-frontend:latest

# Create network (if not exists)
docker network create notehub

# Stop and remove individual containers
docker stop auth-service && docker rm auth-service
docker stop user-service && docker rm user-service
docker stop frontend && docker rm frontend
```

#### Useful Docker Management Commands
```bash
# List running containers
docker ps

# List all containers (including stopped)
docker ps -a

# View container logs
docker logs -f auth-service

# Execute command in running container
docker exec -it auth-service sh

# Inspect container
docker inspect auth-service

# View container resource usage
docker stats

# Remove unused images
docker image prune

# Remove all stopped containers
docker container prune
```

**Independent Services**: Each service (auth-service, user-service, frontend) builds and runs independently in its own container. Service Dockerfiles only include `shared/` utilities and their own code—no cross-dependencies. If you need service startup order, add `depends_on` in `docker-compose.yml`.

All services source the same `.env` file, so changing that single file updates container ports too. Images are multi-stage builds (Node 20 on Alpine) and expose the service-specific ports defined there.

### 5. Useful tips
- Update `.env` to change ports globally without touching code.
- `shared/config/services.config.js` is the single source of truth and loads `.env` before exposing `SERVICES_CONFIG`.
- If you add new microservices, read their port with `const getPort = require("../../shared/utils/getServicePort")`.

