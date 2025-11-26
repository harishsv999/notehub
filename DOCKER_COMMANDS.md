# Docker Commands Quick Reference

## 🚀 Quick Start

### Run All Services
```bash
docker compose up --build
```

### Run Individual Services
```bash
# Auth Service
docker compose up --build auth-service

# User Service
docker compose up --build user-service

# Frontend
docker compose up --build frontend
```

---

## 📋 Complete Command Reference

### All Services (Docker Compose)

| Command | Description |
|---------|-------------|
| `docker compose up --build` | Build and start all services (foreground) |
| `docker compose up -d --build` | Build and start all services (background/detached) |
| `docker compose up` | Start all services (no rebuild) |
| `docker compose down` | Stop and remove all containers |
| `docker compose down -v` | Stop, remove containers and volumes |
| `docker compose ps` | List all services status |
| `docker compose logs -f` | View logs from all services |
| `docker compose logs -f <service>` | View logs from specific service |
| `docker compose restart <service>` | Restart specific service |
| `docker compose stop` | Stop all services (keep containers) |
| `docker compose start` | Start stopped services |

### Individual Services (Docker Compose)

#### Auth Service
```bash
# Start
docker compose up --build auth-service

# Start in background
docker compose up -d --build auth-service

# Stop
docker compose stop auth-service

# View logs
docker compose logs -f auth-service

# Restart
docker compose restart auth-service
```

#### User Service
```bash
# Start
docker compose up --build user-service

# Start in background
docker compose up -d --build user-service

# Stop
docker compose stop user-service

# View logs
docker compose logs -f user-service

# Restart
docker compose restart user-service
```

#### Frontend
```bash
# Start
docker compose up --build frontend

# Start in background
docker compose up -d --build frontend

# Stop
docker compose stop frontend

# View logs
docker compose logs -f frontend

# Restart
docker compose restart frontend
```

### Individual Services (Docker CLI)

#### Auth Service
```bash
# Build image
docker build \
  --build-arg AUTH_SERVICE_PORT=${AUTH_SERVICE_PORT:-6001} \
  -f services/auth-service/Dockerfile \
  -t notehub-auth-service:latest \
  .

# Run container
docker run -d \
  --name auth-service \
  --env-file .env \
  -p ${AUTH_SERVICE_PORT:-6001}:${AUTH_SERVICE_PORT:-6001} \
  --network notehub \
  --restart unless-stopped \
  notehub-auth-service:latest

# Stop and remove
docker stop auth-service && docker rm auth-service
```

#### User Service
```bash
# Build image
docker build \
  --build-arg USER_SERVICE_PORT=${USER_SERVICE_PORT:-6005} \
  -f services/user-service/Dockerfile \
  -t notehub-user-service:latest \
  .

# Run container
docker run -d \
  --name user-service \
  --env-file .env \
  -p ${USER_SERVICE_PORT:-6005}:${USER_SERVICE_PORT:-6005} \
  --network notehub \
  --restart unless-stopped \
  notehub-user-service:latest

# Stop and remove
docker stop user-service && docker rm user-service
```

#### Frontend
```bash
# Build image
docker build \
  --build-arg FRONTEND_PORT=${FRONTEND_PORT:-3000} \
  -f frontend/Dockerfile \
  -t notehub-frontend:latest \
  .

# Run container
docker run -d \
  --name frontend \
  --env-file .env \
  -p ${FRONTEND_PORT:-3000}:${FRONTEND_PORT:-3000} \
  --network notehub \
  --restart unless-stopped \
  notehub-frontend:latest

# Stop and remove
docker stop frontend && docker rm frontend
```

### Network Management
```bash
# Create network (if using Docker CLI)
docker network create notehub

# List networks
docker network ls

# Inspect network
docker network inspect notehub

# Remove network
docker network rm notehub
```

### Container Management
```bash
# List running containers
docker ps

# List all containers
docker ps -a

# View container logs
docker logs -f <container-name>

# Execute command in container
docker exec -it <container-name> sh

# Inspect container
docker inspect <container-name>

# View resource usage
docker stats

# Stop container
docker stop <container-name>

# Start stopped container
docker start <container-name>

# Remove container
docker rm <container-name>

# Remove stopped containers
docker container prune
```

### Image Management
```bash
# List images
docker images

# Remove image
docker rmi <image-name>

# Remove unused images
docker image prune

# Remove all unused images (not just dangling)
docker image prune -a
```

### Cleanup Commands
```bash
# Remove all stopped containers
docker container prune

# Remove unused images
docker image prune

# Remove unused volumes
docker volume prune

# Remove everything (containers, networks, images)
docker system prune -a
```

---

## 🔍 Troubleshooting

### Check if services are running
```bash
docker compose ps
# or
docker ps
```

### View service logs
```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f auth-service
```

### Rebuild after code changes
```bash
# Rebuild specific service
docker compose build auth-service
docker compose up -d auth-service

# Rebuild all services
docker compose build
docker compose up -d
```

### Access container shell
```bash
docker exec -it auth-service sh
docker exec -it user-service sh
docker exec -it frontend sh
```

### Check port conflicts
```bash
# Check if port is in use
lsof -i :6001  # macOS/Linux
netstat -ano | findstr :6001  # Windows
```

---

## 📝 Notes

- All commands assume you're in the project root directory
- Make sure `.env` file exists with required port variables
- Default ports: Frontend (3000), Auth (6001), User (6005)
- Services read ports from `.env` file automatically
- Use `docker compose` (newer) or `docker-compose` (older) based on your Docker version

