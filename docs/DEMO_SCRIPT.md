# Live Demo Script (5–7 minutes)

Use this order for viva or project presentation.

## Before you start

```bash
# Terminal 1 - MongoDB (if not using Docker)
docker run -d -p 27017:27017 --name mongodb mongo:7

# Terminal 2 - Backend
cd backend
node src/scripts/seedAdmin.js
npm run dev

# Terminal 3 - Frontend
cd frontend
npm run dev
```

Open: **http://localhost:5173**

---

## Part 1: Authentication (1 min)

1. Show **Register** — create a normal user account.
2. **Logout** → **Login** as `admin@taskflow.com` / `admin123`.
3. Say: *"Passwords are hashed with bcrypt; login returns a JWT stored in localStorage."*

---

## Part 2: Dashboard & Tasks (2 min)

1. Open **Dashboard** — point to stat cards (total, pending, in progress, completed).
2. Go to **Tasks** → **+ New Task** — create a task with priority and due date.
3. Use **search** and **status filter**.
4. **Edit** and **Delete** a task.
5. Say: *"CRUD goes through REST API; only the task owner (or admin) can modify it."*

---

## Part 3: Admin Panel (1 min)

1. Open **Admin** — show user list and system stats.
2. Say: *"Admin routes use JWT + role check middleware on backend."*

---

## Part 4: Backend API (1 min)

```bash
curl http://localhost:5000/api/health
```

Show `docs/API.md` or Postman with:
- `POST /api/auth/login`
- `GET /api/tasks` with `Authorization: Bearer <token>`

---

## Part 5: DevOps (2 min)

1. Show `docker-compose.yml` — explain 3 services: frontend, backend, MongoDB.
2. Run (optional if time):
   ```bash
   docker compose up -d --build
   ```
3. Open `Jenkinsfile` — explain stages: Checkout → Test → Docker Build → Deploy.
4. Mention Prometheus: `GET /metrics` on backend.

---

## Closing line

> "TaskFlow is a production-style MERN app with JWT auth, MVC backend, Docker deployment, and Jenkins CI/CD — ready for team or solo use."

---

## If something breaks

| Issue | Fix |
|-------|-----|
| Cannot connect to MongoDB | Start MongoDB or check `MONGODB_URI` in `backend/.env` |
| 401 on API | Log in again; token may have expired |
| CORS error | Set `CLIENT_URL=http://localhost:5173` in backend `.env` |
