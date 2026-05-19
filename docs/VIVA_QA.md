# Viva Questions & Answers — TaskFlow

Easy explanations you can speak confidently.

---

## 1. What is your project about?

**Answer:** TaskFlow is a Task Management System where users can register, log in, create tasks, update status, and track progress. Admins can manage all users. It uses MERN stack with Docker and Jenkins for DevOps.

---

## 2. What is MERN stack?

**Answer:**
- **M**ongoDB — database (NoSQL, stores JSON-like documents)
- **E**xpress — backend framework for Node.js
- **R**eact — frontend UI library
- **N**ode.js — JavaScript runtime for server

---

## 3. How does JWT authentication work?

**Answer:** When user logs in, server checks password with bcrypt. If correct, server creates a JWT (signed token) containing user ID. Client stores it and sends it in every API request header. Server verifies the signature before allowing access.

---

## 4. Why use bcrypt for passwords?

**Answer:** Passwords are never stored in plain text. bcrypt hashes them with a salt, making them safe even if database is leaked. Login compares hash, not plain password.

---

## 5. What is MVC?

**Answer:**
- **Model** — database schema (User, Task in Mongoose)
- **View** — React UI (what user sees)
- **Controller** — logic that handles requests (authController, taskController)

Routes connect URL to controllers.

---

## 6. What are protected routes?

**Answer:** Routes that need login. Frontend uses `ProtectedRoute` component — if no user, redirect to login. Backend uses `protect` middleware — if no valid JWT, return 401.

---

## 7. How does pagination work?

**Answer:** API accepts `page` and `limit` query params. MongoDB uses `.skip((page-1)*limit).limit(limit)` to return only that page. Response includes total count and total pages.

---

## 8. What is Docker?

**Answer:** Docker packages the app and its dependencies into containers — lightweight isolated environments. Same app runs on any machine with Docker installed.

---

## 9. What is docker-compose?

**Answer:** Tool to run multiple containers together (MongoDB + backend + frontend) with one command: `docker compose up`. Networks and volumes are defined in `docker-compose.yml`.

---

## 10. What does Jenkins do in your project?

**Answer:** Jenkins automates CI/CD. On every code push it: installs packages, runs tests, builds Docker images, and deploys. This is defined in `Jenkinsfile`.

---

## 11. Difference between SQL and MongoDB?

**Answer:** SQL uses tables and rows with fixed schema. MongoDB stores documents (JSON-like) in collections — flexible schema, good for nested data like tasks with varying fields.

---

## 12. What is REST API?

**Answer:** REST uses HTTP methods on resources:
- GET — read
- POST — create
- PUT — update
- DELETE — remove

Example: `GET /api/tasks`, `POST /api/tasks`

---

## 13. What is CORS?

**Answer:** Cross-Origin Resource Sharing. Browser blocks frontend (port 5173) from calling backend (port 5000) unless backend allows it via `cors` middleware with `CLIENT_URL`.

---

## 14. What is Prometheus/Grafana?

**Answer:** Prometheus collects metrics (request count, CPU) from `/metrics` endpoint. Grafana shows graphs/dashboards. Optional monitoring bonus in our project.

---

## 15. How would you improve this project?

**Answer:** Add refresh tokens, email verification, unit tests with Jest/Supertest, Kubernetes deployment, and HTTPS in production.
