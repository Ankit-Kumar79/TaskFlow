# TaskFlow — Task Management System (MERN + DevOps)

A full-stack **Task Management System** built with the MERN stack, Docker, Jenkins CI/CD, and optional Prometheus/Grafana monitoring. Designed for college projects, viva, and resume.

![Dashboard](docs/screenshots/dashboard-placeholder.png)
> Add your screenshot to `docs/screenshots/` after running the app.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS, Axios, React Router |
| Backend | Node.js 20, Express, JWT, bcrypt |
| Database | MongoDB, Mongoose |
| DevOps | Docker, docker-compose, Jenkins, Prometheus, Grafana |

---

## Features

- User registration & login with JWT
- Password hashing (bcrypt)
- Protected routes (user + admin)
- Task CRUD with search, filter, pagination
- Dashboard statistics cards
- Admin panel: view/delete users, system stats
- REST API with MVC structure
- Docker multi-container deployment
- Jenkins CI/CD pipeline

---

## Project Structure

```
TaskFlow/
├── frontend/          # React + Vite + Tailwind
├── backend/           # Express API (MVC)
├── monitoring/        # Prometheus config
├── docs/              # API, deployment, viva, architecture
├── docker-compose.yml
├── Jenkinsfile
└── README.md
```

---

## Quick Start (Local)

### Prerequisites

- Node.js 20+
- MongoDB (local or Atlas)
- npm

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and JWT_SECRET
npm install
node src/scripts/seedAdmin.js   # Creates admin@taskflow.com / admin123
npm run dev
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open **http://localhost:5173**

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@taskflow.com | admin123 |
| User | Register via UI | — |

---

## Docker Deployment

```bash
# From project root
cp .env.example .env
docker compose up -d --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000/api |
| MongoDB | localhost:27017 |

**With monitoring:**

```bash
docker compose --profile monitoring up -d --build
```

| Service | URL |
|---------|-----|
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3001 (admin/admin) |

---

## Jenkins CI/CD

See [docs/JENKINS_SETUP.md](docs/JENKINS_SETUP.md) and [docs/CICD_WORKFLOW.md](docs/CICD_WORKFLOW.md).

---

## Documentation

| Document | Description |
|----------|-------------|
| [docs/API.md](docs/API.md) | REST API reference |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Architecture diagram |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Ubuntu/Linux deployment |
| [docs/CICD_WORKFLOW.md](docs/CICD_WORKFLOW.md) | CI/CD explanation |
| [docs/VIVA_QA.md](docs/VIVA_QA.md) | Viva questions & answers |
| [docs/RESUME_PROJECT.md](docs/RESUME_PROJECT.md) | Resume-ready description |
| [docs/DOCKER_COMMANDS.md](docs/DOCKER_COMMANDS.md) | Docker cheat sheet |

---

## API Health Check

```bash
curl http://localhost:5000/api/health
```

---

## License

MIT — use freely for learning and projects.
