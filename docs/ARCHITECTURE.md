# TaskFlow Architecture

## High-Level Architecture (Text Diagram)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              CLIENT (Browser)                            │
│                     React + Vite + Tailwind + Axios                      │
└─────────────────────────────────┬───────────────────────────────────────┘
                                  │ HTTP (REST + JWT)
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         NGINX (Docker - Frontend)                        │
│                    Serves static build + SPA routing                     │
└─────────────────────────────────┬───────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    EXPRESS API (Node.js - Backend)                       │
│  ┌──────────┐  ┌─────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  Routes  │→ │ Controllers │→ │   Models     │→ │     MongoDB      │  │
│  └──────────┘  └─────────────┘  └──────────────┘  └──────────────────┘  │
│  Middleware: auth (JWT), validation, error handler, metrics              │
└─────────────────────────────────┬───────────────────────────────────────┘
                                  │
          ┌───────────────────────┼───────────────────────┐
          ▼                       ▼                       ▼
   ┌─────────────┐        ┌─────────────┐        ┌─────────────┐
   │  MongoDB    │        │ Prometheus  │        │   Grafana   │
   │  (tasks,    │        │  (scrapes   │        │ (dashboards)│
   │   users)    │        │  /metrics)  │        │             │
   └─────────────┘        └─────────────┘        └─────────────┘
```

## MVC Flow (Backend)

```
Request → Route → Middleware (auth/validate) → Controller → Model (Mongoose) → DB
                                                      ↓
                                              Response JSON
```

## Authentication Flow

```
1. User registers/logs in
2. Server validates credentials (bcrypt compare)
3. Server signs JWT with user ID
4. Client stores token in localStorage
5. Axios interceptor adds "Authorization: Bearer <token>" to each API call
6. protect middleware verifies JWT on protected routes
```

## Database Collections

### users
| Field | Type | Notes |
|-------|------|-------|
| name | String | Required |
| email | String | Unique |
| password | String | Hashed, select: false |
| role | String | user \| admin |

### tasks
| Field | Type | Notes |
|-------|------|-------|
| user | ObjectId | Ref to User |
| title | String | Required |
| description | String | Optional |
| status | Enum | pending, in-progress, completed |
| priority | Enum | low, medium, high |
| dueDate | Date | Optional |

## Folder Structure

```
backend/src/
  config/     → db, metrics
  controllers/→ business logic
  middleware/ → auth, errors, validation
  models/     → Mongoose schemas
  routes/     → API endpoints
  utils/      → JWT helper
  server.js   → entry point

frontend/src/
  components/ → Layout, forms, cards
  context/    → Auth state
  pages/      → Login, Dashboard, Tasks, Admin
  services/   → Axios API client
```
