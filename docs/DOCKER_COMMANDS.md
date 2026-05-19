# Docker Commands Cheat Sheet

## Basic

```bash
# Build and start all services
docker compose up -d --build

# Stop all services
docker compose down

# View logs
docker compose logs -f
docker compose logs -f backend

# List running containers
docker ps

# Restart a service
docker compose restart backend
```

## Build Individual Images

```bash
docker build -t taskflow-backend ./backend
docker build -t taskflow-frontend ./frontend
```

## With Monitoring Profile

```bash
docker compose --profile monitoring up -d --build
```

## Exec into Container

```bash
docker compose exec backend sh
docker compose exec backend node src/scripts/seedAdmin.js
docker compose exec mongodb mongosh taskflow
```

## Clean Up

```bash
# Remove containers and networks
docker compose down

# Also remove volumes (deletes DB data!)
docker compose down -v

# Remove unused images
docker image prune -f
```

## Troubleshooting

```bash
# Check backend health
curl http://localhost:5000/api/health

# Check frontend
curl http://localhost:3000/health

# View backend env inside container
docker compose exec backend printenv
```
