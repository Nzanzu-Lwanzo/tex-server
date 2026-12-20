# Tex Backend

The Tex backend is a NestJS API and Socket.IO server for device-based, end-to-end encrypted chat. It stores users, chats, chat profiles, public keys, encryption keys, and messages in PostgreSQL.

## Technology

- Node.js 24
- TypeScript
- NestJS 11
- Socket.IO 4
- Prisma 7 with PostgreSQL
- Redis Stack Server
- Docker Compose
- pnpm 11

## Features

- Device registration and unregistration
- Device authentication through the `X-Device-ID` header
- User and connected-user discovery
- One-to-one chat creation and chat lookup
- Public-key and chat-key storage
- Message persistence and retrieval
- Real-time user presence and message delivery
- Prisma-managed PostgreSQL migrations

## Prerequisites

- Node.js 24.16.0 or compatible
- pnpm 11
- Docker with Docker Compose
- A PostgreSQL database, or Docker Compose to run it locally
- Redis Stack Server, or Docker Compose to run it locally

Install pnpm if it is not already available:

## Configuration

Create a `.env` file in the project root. Keep real credentials out of source control.

```dotenv
ENV=dev
PORT=5500

REDIS_PASSWORD=replace-with-a-strong-password
REDIS_USERNAME=default
REDIS_HOST=localhost

POSTGRES_USER=tex
POSTGRES_PASSWORD=replace-with-a-strong-password
POSTGRES_DB=tex
DATABASE_URL="postgresql://tex:replace-with-a-strong-password@localhost:5432/tex"
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | HTTP server port; defaults to `5500` |
| `REDIS_PASSWORD` | Yes | Password used for the Redis connection |
| `REDIS_USERNAME` | Yes | Redis user; typically `default` |
| `REDIS_HOST` | No | Redis host; defaults to `localhost` |
| `POSTGRES_USER` | For Docker Compose | PostgreSQL bootstrap user |
| `POSTGRES_PASSWORD` | For Docker Compose | PostgreSQL bootstrap password |
| `POSTGRES_DB` | For Docker Compose | PostgreSQL database name |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by Prisma |
| `ENV` | No | Runtime environment label |

The `.env.dev` and `.env.prod` files are variable-reference templates, not complete environment configurations.

## Local development

### 1. Start PostgreSQL and Redis

The Compose stack reads database credentials and the Redis password from `.env`.

```bash
docker compose up -d
docker compose ps
```

This starts:

- PostgreSQL 18 on `localhost:5432`
- Redis Stack Server on `localhost:6379`

Named volumes `tex_pg` and `tex_redis` preserve local database and Redis data.

### 2. Install dependencies

```bash
pnpm install
```

### 3. Generate the Prisma client and apply migrations

```bash
pnpm prisma:generate
pnpm prisma:dev
```

For a database that already has migrations and should not start an interactive migration workflow:

```bash
pnpm prisma:prod
```

### 4. Start the server

```bash
pnpm start:dev
```

The HTTP API and Socket.IO gateway listen on `http://localhost:5500` by default.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm start:dev` | Start in watch mode |
| `pnpm start:debug` | Start with debugging and watch mode |
| `pnpm start` | Start with the Nest CLI |
| `pnpm build` | Compile the application into `dist/` |
| `pnpm start:prod` | Run the compiled application |
| `pnpm lint` | Lint and fix TypeScript sources |
| `pnpm format` | Format TypeScript source and test files |
| `pnpm test` | Run Jest unit tests |
| `pnpm test:watch` | Run Jest in watch mode |
| `pnpm test:cov` | Generate a Jest coverage report |
| `pnpm test:e2e` | Run the configured end-to-end Jest suite |
| `pnpm prisma:generate` | Generate the Prisma client |
| `pnpm prisma:dev` | Create and apply a development migration |
| `pnpm prisma:prod` | Deploy existing migrations |
| `pnpm prisma:studio` | Open Prisma Studio |
| `pnpm prisma:lint` | Validate and format the Prisma schema |
| `pnpm prisma:reset` | Reset the development database |

After Nest compiles the application, `scripts/flatten-dist.js` moves the compiled files from `dist/src/` to `dist/`. This keeps the entry point at `dist/main.js` for both `pnpm start:prod` and the Docker image, while leaving other build output in place.

No test files are currently included in the repository.

## HTTP API

All routes are prefixed by their controller paths under the server origin.

### Device routes

| Method | Route | Authentication | Description |
| --- | --- | --- | --- |
| `POST` | `/api/register` | None | Register a device UUID and name |
| `GET` | `/api/users` | `X-Device-ID` | List users; optionally filter with `?connected=true` or `?connected=false` |
| `GET` | `/api/device/:id` | `X-Device-ID` | Get a user by UUID |
| `DELETE` | `/api/unregister` | `X-Device-ID` | Delete the registered device |

Example registration:

```bash
curl -X POST http://localhost:5500/api/register \
  -H 'Content-Type: application/json' \
  -d '{"id":"00000000-0000-4000-8000-000000000001","name":"My Device"}'
```

The `X-Device-ID` header must contain a registered UUID in v4 format. Protected HTTP routes use `DeviceGuard`.

### Chat routes

| Method | Route | Authentication | Description |
| --- | --- | --- | --- |
| `POST` | `/chat` | `X-Device-ID` | Create or retrieve a chat |
| `GET` | `/chat` | `X-Device-ID` | List chats for the device |
| `GET` | `/chat/:id` | `X-Device-ID` | Get one chat |
| `GET` | `/chat/messages/:id` | `X-Device-ID` | Get messages for a chat |
| `PATCH` | `/chat/:cid/profile/:pid/join` | `X-Device-ID` | Add a participant public key to a chat profile |
| `PATCH` | `/chat/:id/key` | `X-Device-ID` | Store the chat key and key-author profile ID |
| `DELETE` | `/chat/:id` | `X-Device-ID` | Delete a chat |

Create-chat body:

```json
{
  "ids": ["00000000-0000-4000-8000-000000000002"],
  "pubKey": {}
}
```

Chat key body:

```json
{
  "key": "encrypted-chat-key",
  "profileID": "00000000-0000-4000-8000-000000000003"
}
```

Public-key bodies must be JSON objects.

### Profile routes

| Method | Route | Authentication | Description |
| --- | --- | --- | --- |
| `GET` | `/profile/:id` | `X-Device-ID` | Get a chat profile |
| `PATCH` | `/profile/:id` | `X-Device-ID` | Update the profile public key |

Profile update body:

```json
{
  "pubKey": {}
}
```

## Socket.IO

The Socket.IO gateway shares the HTTP server origin and is configured with the same CORS policy.

Connect with the registered device UUID as authentication:

```javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:5500', {
  auth: { id: '00000000-0000-4000-8000-000000000001' },
});
```

Server events:

| Event | Payload | Direction | Description |
| --- | --- | --- | --- |
| `useronline` | User/profile state | Server broadcast | Emitted after a device connects |
| `useroffline` | User/profile state | Server broadcast | Emitted after a device disconnects |
| `userleft` | `{ deviceID }` | Server broadcast | Emitted when a device unregisters |
| `message` | Persisted message | Client to server / server to recipient | Send and relay a chat message |

Send a message:

```javascript
socket.emit('message', {
  id: '00000000-0000-4000-8000-000000000004',
  text: 'encrypted-message-text',
  chatID: '00000000-0000-4000-8000-000000000005',
  socketID: 'recipient-socket-id',
  profileID: '00000000-0000-4000-8000-000000000003',
});
```

The server persists message `text` as JSON and returns the saved message, including the sender profile and public key, to the recipient socket.

## Database model

Prisma models are split across `prisma/models/`:

- `User`: a device identity, connection state, socket ID, and chat profiles
- `Profile`: a user's participation in a specific chat and optional public key
- `Chat`: participants, messages, optional shared key, and key author
- `Message`: JSON message text, sender profile, chat, and timestamp

The generated Prisma client is written to `generated/prisma` and is excluded from source control.

Useful database commands:

```bash
pnpm prisma:studio
pnpm prisma:lint
pnpm prisma:reset
```

Use `pnpm prisma:reset` only in a disposable development database; it deletes data.

## CORS

CORS origins are currently declared as an allowlist in `src/lib/cors.ts`. Update this file when adding an application origin. The server allows `GET`, `POST`, `PATCH`, and `DELETE` and supports credentialed requests.

## Docker

Build the application image:

```bash
docker build -t tex-backend .
```

Run the container with an explicit environment or an environment file:

```bash
docker run --rm -p 5500:5500 --env-file .env tex-backend
```

The container uses Node.js 24 Alpine, runs as the `node` user, exposes port `5500`, and starts `dist/main.js`. The deployment workflow applies pending Prisma migrations inside the backend container after recreation, using that container's configured environment (including `DATABASE_URL`).

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and publishes `tex-backend` to Docker Hub on pushes to `main`, then connects by SSH and recreates the Docker Compose deployment.

Required GitHub Actions secrets:

- `DOCKER_USERNAME`
- `DOCKER_PASSWORD`
- `HOST`
- `USER`
- `SSH_KEY`
- `SSH_PASSPHRASE`
- `PORT`

The deployment script expects the Compose stack at `/home/project/tex` on the target host.

## Maintenance notes

- PostgreSQL and Redis ports are published to the host in `docker-compose.yml` for local development. They should not be publicly exposed in production.
- Stop local infrastructure with `docker compose down`; add `-v` only when local volumes should also be deleted.
- The hourly cronjob currently contains a placeholder and does not yet delete 24-hour-old messages.
- Redis is initialized during application startup, but the primary persisted application data is in PostgreSQL.