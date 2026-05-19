# CI/CD Workflow Explanation

## What is CI/CD?

- **CI (Continuous Integration):** Every code push automatically builds and tests the app.
- **CD (Continuous Deployment):** After tests pass, the app is deployed automatically.

## TaskFlow Pipeline (Jenkins)

```
┌──────────┐   ┌──────────┐   ┌──────────┐   ┌─────────────┐   ┌──────────┐
│ Checkout │ → │ Install  │ → │   Test   │ → │ Docker Build│ → │  Deploy  │
│  (Git)   │   │ npm deps │   │ backend  │   │  images     │   │ compose  │
│          │   │          │   │ frontend │   │             │   │  up -d   │
└──────────┘   └──────────┘   └──────────┘   └─────────────┘   └──────────┘
```

### Stage 1: Checkout
Jenkins pulls the latest code from GitHub (connected via webhook or polling).

### Stage 2: Install Dependencies
Runs `npm install` in both `backend/` and `frontend/` in parallel.

### Stage 3: Test
- Backend: `npm test` (Node.js built-in test runner)
- Frontend: `npm test` (placeholder; extend with Vitest)

### Stage 4: Build Frontend
Runs `npm run build` to verify production build succeeds.

### Stage 5: Docker Build
Creates Docker images:
- `taskflow-backend:<build-number>`
- `taskflow-frontend:<build-number>`

### Stage 6: Deploy (main branch only)
Runs `docker compose up -d --build` on the deployment server.

## GitHub Integration

1. Push code to GitHub repository
2. Jenkins job configured with Git SCM
3. Webhook triggers build on push to `main`
4. Pipeline runs automatically

## How to Explain in Viva (30 seconds)

> "When a developer pushes code to GitHub, Jenkins automatically pulls the code, installs dependencies, runs tests, builds Docker images, and deploys the application using docker-compose. This reduces manual errors and speeds up delivery."

## Failure Handling

- If tests fail → pipeline stops, no deployment
- `post { failure }` block logs failure
- `cleanWs()` cleans workspace after each run
