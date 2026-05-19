# TaskFlow API Documentation

Base URL: `http://localhost:5000/api`

All protected routes require header:
```
Authorization: Bearer <JWT_TOKEN>
```

---

## Authentication

### Register
`POST /auth/register`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

**Response 201:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbG..."
  }
}
```

### Login
`POST /auth/login`

```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

### Get Current User
`GET /auth/me` (Protected)

---

## Tasks

### List Tasks (with pagination & filters)
`GET /tasks?page=1&limit=10&search=report&status=pending&priority=high`

**Response:**
```json
{
  "success": true,
  "data": [ { "_id": "...", "title": "...", "status": "pending" } ],
  "pagination": { "page": 1, "limit": 10, "total": 25, "pages": 3 }
}
```

### Task Statistics
`GET /tasks/stats` (Protected)

### Get Task by ID
`GET /tasks/:id` (Protected)

### Create Task
`POST /tasks` (Protected)

```json
{
  "title": "Finish assignment",
  "description": "DevOps project",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-05-25T00:00:00.000Z"
}
```

### Update Task
`PUT /tasks/:id` (Protected)

### Delete Task
`DELETE /tasks/:id` (Protected)

---

## Admin (Admin role only)

### System Stats
`GET /admin/stats`

### List Users
`GET /admin/users?page=1&limit=10&search=john`

### Delete User
`DELETE /admin/users/:id`

---

## Health & Metrics

| Endpoint | Description |
|----------|-------------|
| `GET /api/health` | Health check |
| `GET /metrics` | Prometheus metrics |

---

## Error Format

```json
{
  "success": false,
  "message": "Error description"
}
```

| Code | Meaning |
|------|---------|
| 400 | Validation error |
| 401 | Unauthorized |
| 403 | Forbidden (admin only) |
| 404 | Not found |
| 500 | Server error |
