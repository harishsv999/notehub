## NoteHub – Local Development

### 1. Configure environment ports
- `.env` for the environment variables for the project.
- Adjust the port numbers only in this file. Every workspace (frontend + microservices) now reads from it automatically.

### 2. Install dependencies
```bash
npm install
```
Runs workspace installs for `frontend`, `services/*`, and `shared`.

### 3. Start individual services
- Auth service: `npm run dev:auth`
- Frontend: `npm run dev --workspace=frontend`

Each service boots on the port defined in `.env`. If a port is missing, the process exits with a helpful error.

### 4. Useful tips
- Update `.env` to change ports globally without touching code.
- `shared/config/services.config.js` is the single source of truth and loads `.env` before exposing `SERVICES_CONFIG`.
- If you add new microservices, read their port with `const getPort = require("../../shared/utils/getServicePort")`.

