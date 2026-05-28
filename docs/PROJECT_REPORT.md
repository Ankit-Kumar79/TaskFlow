# PROJECT REPORT
**(Project Term January-May 2026)**

---

# TASKFLOW — DEVOPS ORCHESTRATED MERN STACK TASK MANAGEMENT SYSTEM

**Submitted by**
**[Name of Student 1]**  
**Registration Number:** [Your Registration Number]  

**Course Code:** [Your Course Code]  

**Under the Guidance of**  
**[Name of Faculty Mentor]**  
[Designation of Faculty Mentor]  

School of Computer Science and Engineering  
Lovely Professional University, Phagwara, Punjab.  

---

## DECLARATION

I hereby declare that the project work entitled **"TaskFlow — DevOps Orchestrated MERN Stack Task Management System"** is an authentic record of my own work carried out as requirements of Project for the award of B.Tech Degree in Computer Science and Engineering from Lovely Professional University, Phagwara, under the guidance of **[Name of Faculty Mentor]**, during January to May 2026. All the information furnished in this project report is based on my own intensive work and is genuine.

**Name of Student:** [Your Name]  
**Registration Number:** [Your Registration Number]  

**(Signature of Student)**  
**Date:**  

---

## CERTIFICATE

This is to certify that the declaration statement made by the student is correct to the best of my knowledge and belief. He has completed this Project under my guidance and supervision. The present work is the result of his original investigation, effort, and study. No part of the work has ever been submitted for any other degree at any University. The Project is fit for the submission and partial fulfillment of the conditions for the award of B.Tech Degree in Computer Science and Engineering from Lovely Professional University, Phagwara.

**Signature and Name of the Mentor**  
[Mentor Name]  
[Designation]  
School of Computer Science and Engineering,  
Lovely Professional University,  
Phagwara, Punjab.  

**Date:**  

---

## ACKNOWLEDGEMENT

I express my deepest gratitude to my esteemed project mentor, **[Name of Faculty Mentor]**, School of Computer Science and Engineering, Lovely Professional University, for their invaluable guidance, constant encouragement, and insightful feedback throughout the course of this project. Their academic and technical mentorship has been a continuous source of inspiration.

I would also like to thank the School of Computer Science and Engineering and the administration of Lovely Professional University for providing the necessary computing resources, infrastructure, and an encouraging academic environment to carry out this project.

Finally, I express my sincere appreciation to my family and friends for their unwavering support and motivation during the completion of this software development and DevOps automation project.

**[Your Name]**  
**Registration Number:** [Your Registration Number]  

---

## TABLE OF CONTENTS

*   **Cover Page**
*   **Declaration**
*   **Certificate**
*   **Acknowledgement**
*   **Table of Contents**
*   **1. INTRODUCTION** ............................................................................................ 1
    *   1.1. Overview of TaskFlow ................................................................................ 1
    *   1.2. Tech Stack Architecture ............................................................................. 1
        *   1.2.1. Core application stack ........................................................................ 1
        *   1.2.2. DevOps and containerization layer ................................................... 1
    *   1.3. Key Features of the System .......................................................................... 2
*   **2. SCOPE OF THE STUDY (PROBLEM STATEMENT)** .............................................. 3
    *   2.1. Problem Statement .................................................................................. 3
    *   2.2. Objective and Goals .................................................................................. 3
*   **3. EXISTING SYSTEM** ............................................................................................ 4
    *   3.1. Introduction ............................................................................................ 4
    *   3.2. Existing Software and Limitations ............................................................... 4
    *   3.3. DFD for Present System ............................................................................ 4
    *   3.4. What's New in the System to be Developed ................................................ 5
*   **4. PROBLEM ANALYSIS** ....................................................................................... 6
    *   4.1. Product Definition .................................................................................... 6
    *   4.2. Feasibility Analysis .................................................................................... 6
        *   4.2.1. Technical feasibility ........................................................................... 6
        *   4.2.2. Operational feasibility ....................................................................... 6
        *   4.2.3. Economic feasibility ........................................................................... 6
    *   4.3. Project Plan ............................................................................................. 7
*   **5. SOFTWARE REQUIREMENT ANALYSIS** ............................................................ 8
    *   5.1. Introduction ............................................................................................ 8
    *   5.2. General Description .................................................................................. 8
    *   5.3. Specific Requirements ................................................................................ 8
        *   5.3.1. Functional requirements ..................................................................... 8
        *   5.3.2. Non-functional requirements .............................................................. 9
        *   5.3.3. Hardware and software requirements ................................................. 9
*   **6. DESIGN** .......................................................................................................... 10
    *   6.1. System Design and Architecture ................................................................ 10
    *   6.2. Design Notations and Schema ................................................................... 10
    *   6.3. Detailed MVC Flow .................................................................................... 11
    *   6.4. Flowcharts ............................................................................................... 12
    *   6.5. Pseudo Code ............................................................................................ 12
*   **7. TESTING** ......................................................................................................... 14
    *   7.1. Functional Testing ..................................................................................... 14
    *   7.2. Structural Testing ...................................................................................... 14
    *   7.3. Levels of Testing ....................................................................................... 14
    *   7.4. Testing the Project ..................................................................................... 15
*   **8. IMPLEMENTATION** ......................................................................................... 16
    *   8.1. Implementation of the Project .................................................................... 16
    *   8.2. Conversion Plan ....................................................................................... 16
    *   8.3. Post-Implementation and Software Maintenance ....................................... 17
*   **9. PROJECT LEGACY** .......................................................................................... 18
    *   9.1. Current Status of the Project ...................................................................... 18
    *   9.2. Remaining Areas of Concern ..................................................................... 18
    *   9.3. Technical and Managerial Lessons Learnt ................................................... 18
*   **11. SOURCE CODE OR SYSTEM SNAPSHOTS** ...................................................... 19
*   **12. BIBLIOGRAPHY** ............................................................................................. 20

---

\newpage

# 1. INTRODUCTION

## 1.1. Overview of TaskFlow
TaskFlow is a modern, responsive, full-stack Task Management System designed to streamline task organization, collaboration, and deployment monitoring for small teams and educational labs. Built using the popular MERN stack (MongoDB, Express, React, and Node.js), TaskFlow separates business logic, presentation, and data management into a modular Model-View-Controller (MVC) structure. The core application provides comprehensive Task CRUD operations, real-time statistics, JWT authentication, and administrative controls.

To bridge the gap between application development and IT operations, TaskFlow is orchestrated using DevOps methodologies. The entire environment is containerized via Docker and Docker Compose, enabling deterministic builds and rapid multi-container environment spins. An automated Continuous Integration and Continuous Deployment (CI/CD) pipeline is driven by a Jenkins declarative pipeline, automating testing, builds, and local dockerized deployments on code commits.

## 1.2. Tech Stack Architecture
The architecture is structured across three key engineering dimensions: Frontend, Backend, and DevOps/Monitoring.

### 1.2.1. Core application stack
- **Frontend (Client Layer):** Constructed with React 18, utilizing Vite as the build tool for fast hot module replacement. UI styling is implemented via Tailwind CSS to ensure responsive and accessible components. API requests are routed through Axios interceptors which inject authentication tokens on every request.
- **Backend (Service Layer):** Powered by Node.js 20 and the Express framework, configured using the MVC pattern. Routes are protected by a custom authentication middleware using JSON Web Tokens (JWT) and Bcrypt secure hashing algorithms.
- **Database (Data Layer):** Utilizes MongoDB, a document-based NoSQL database, structured programmatically using Mongoose Object Data Modeling (ODM).

### 1.2.2. DevOps and containerization layer
- **Containerization:** Configured with specific multi-stage Dockerfiles for backend and frontend services, managed as a cohesive unit through Docker Compose.
- **Continuous Integration / Continuous Deployment:** Programmed via Jenkins using a declarative `Jenkinsfile` that automates workspace cleaning, parallel package installation, running test suites, building Docker images, and hot-deploying the multi-container stack.
- **System Monitoring:** Optional containerized monitoring utilizing Prometheus to scrape application and environment metrics from a custom `/metrics` endpoint, visualizing metrics in Grafana dashboards.

```
┌────────────────────────┐         ┌────────────────────────┐         ┌────────────────────────┐
│   React Client (Vite)  │ ◄─────► │   Express API Server   │ ◄─────► │      MongoDB (NoSQL)   │
│     (Frontend Port)    │         │       (Backend Port)   │         │    (Data Persistence)  │
└────────────────────────┘         └───────────┬────────────┘         └────────────────────────┘
                                               │
                                               ▼
                                   ┌────────────────────────┐
                                   │  Prometheus & Grafana  │
                                   │      (Monitoring)      │
                                   └────────────────────────┘
```

## 1.3. Key Features of the System
- **Role-Based Authentication:** Clean division of privileges between standard 'user' and 'admin' roles. Security is guaranteed via secure password hashing (Bcrypt) and stateless JWT sessions.
- **Interactive Dashboard:** Dynamic counters displaying pending, in-progress, and completed tasks along with a clean data-table.
- **Comprehensive Task CRUD:** Users can create, view, search, filter, paginate, update, and delete tasks. Tasks have fields for title, description, priority (low, medium, high), status, and due date.
- **Admin Control Panel:** Dedicated route giving administrators system diagnostics and the capability to list, view, and delete registered user accounts.
- **DevOps Blueprint:** Fully containerized setup ready to run with a single command (`docker compose up --build`), backed by a production-ready Jenkins pipeline.

---

\newpage

# 2. SCOPE OF THE STUDY (PROBLEM STATEMENT)

## 2.1. Problem Statement
In modern academic, research, and corporate environments, small-scale teams require efficient task management tools to organize daily workflows. However, most commercial solutions (like Jira or Asana) present major issues for students and lightweight project teams:
1. **Steep Learning Curve & Over-Complexity:** Commercial systems are overly complex, featuring complex enterprise workflows that distract users from simple task tracking.
2. **Lack of Local Infrastructure Control:** Existing software requires external cloud dependency. Organizations lose control over their data, build steps, and local deployment pipelines.
3. **Black-box Deployment:** For computer science learners, standard cloud deployment removes visibility into containerization, networking, CI/CD automation, and active infrastructure monitoring.

TaskFlow targets this gap by supplying a MERN system that integrates a containerized development environment with an automated pipeline, letting students and DevOps teams inspect every step of deployment and application lifecycle management.

## 2.2. Objective and Goals
The primary objective of this project is to design, develop, and automate the deployment of TaskFlow. The specific goals are:
- **Build a Full-Stack MERN Application:** Code a responsive frontend (React + Tailwind CSS) connected to a secure backend API (Node + Express + MongoDB) built on robust software design patterns.
- **Containerize the Environment:** Package all dependencies into isolated, lightweight Docker containers so that "it runs on my machine" issues are completely removed.
- **Automate with CI/CD:** Establish a Jenkins CI/CD declarative pipeline that executes automated testing, code assembly, and hot deployments.
- **Integrate Infrastructure Observability:** Implement a telemetry pipeline using Prometheus and Grafana to scrape and visualize performance metrics (like system resource utilization and HTTP response status frequencies).

---

\newpage

# 3. EXISTING SYSTEM

## 3.1. Introduction
The existing landscape of task management is dominated by cloud-hosted SaaS (Software as a Service) systems. While these applications serve massive enterprises, they fail to provide customizability for local, offline development, nor do they support educational introspection into CI/CD operations or multi-container networking.

## 3.2. Existing Software and Limitations
Popular options include:
- **Jira:** Highly powerful, but slow, bloated, and expensive for lightweight projects. Its setup requires specialized administrators.
- **Trello:** User-friendly Kanban board, but lacks native advanced monitoring, has minimal role-based security out-of-the-box, and locks data behind proprietary servers.
- **Traditional Spreadsheets (Excel/Google Sheets):** Free and simple, but fail to provide concurrency (multiple users updating status), lack data validation, fail to enforce proper business flows, and do not offer automated metrics.

## 3.3. DFD for Present System
The data flow within the existing manual or cloud-dependent system lacks real-time orchestration, automated tests, and containerization. The diagram below illustrates the typical flow in manual deployment pipelines:

```
┌──────────┐       Code Push       ┌─────────────┐     Manual Pull     ┌─────────────┐
│Developer │ ────────────────────► │ Git Server  │ ──────────────────► │ Prod Server │
└──────────┘                       └─────────────┘                     └──────┬──────┘
                                                                              │ Manual Setup
                                                                              ▼
                                                                       ┌─────────────┐
                                                                       │ Live App    │
                                                                       │ (No Tests)  │
                                                                       └─────────────┘
```

*Limitations of this manual flow:*
1. No automated unit/integration testing occurs on code changes.
2. Developers must manually log into production servers to pull code, reinstall packages, and restart services, leading to downtime and operational errors.
3. Total lack of centralized telemetry (no automated alerts on system resource exhaust or service crashes).

## 3.4. What's New in the System to be Developed
TaskFlow addresses all these traditional operational pain points by integrating modern DevOps engineering principles:

```
                  ┌──────────────┐
                  │ Developer    │
                  └──────┬───────┘
                         │ git push
                         ▼
                  ┌──────────────┐
                  │ GitHub Repo  │
                  └──────┬───────┘
                         │ webhook
                         ▼
                  ┌──────────────┐
                  │  Jenkins     │  ◄── [Runs npm test, builds Docker images]
                  └──────┬───────┘
                         │ docker compose deploy
                         ▼
                  ┌──────────────┐
                  │ Prod Server  │
                  │  (Docker)    │  ◄── [Runs Frontend, Backend, DB & Monitoring]
                  └──────────────┘
```

- **Automated Verification:** The Jenkins pipeline acts as a quality gate. If a developer pushes broken code, the test stage fails, halting deployment and protecting the user environment from downtime.
- **Deterministic Multi-Container Isolation:** Standard Dockerfiles compile React into optimized Nginx static builds and package Express with exact Node environments, orchestrating networks and database volumes automatically.
- **Active System Monitoring:** Prometheus reads live request performance metrics, allowing teams to visualize load graphs in Grafana.

---

\newpage

# 4. PROBLEM ANALYSIS

## 4.1. Product Definition
TaskFlow is a self-contained, enterprise-grade task tracking suite built on a standard MVC backend structure and automated DevOps pipeline. It is defined as a multi-tier client-server software application designed for cross-platform deployment, running locally or on cloud providers (such as Ubuntu VPS servers).

## 4.2. Feasibility Analysis
A comprehensive feasibility study was carried out to assess the viability of the project across three core areas.

### 4.2.1. Technical feasibility
The technology stack selected is mature, robust, and highly documented:
- **MERN Stack:** MongoDB is highly scalable for unstructured task JSON records. Node.js features an asynchronous event-driven loop that handles massive concurrent API requests efficiently. React is the industry standard for fast client-side SPAs (Single Page Applications).
- **Docker & Jenkins:** Highly mature, cross-platform software with massive open-source communities.
Therefore, the project is technically feasible.

### 4.2.2. Operational feasibility
The application features a modern, clean interface that requires zero training. The user interface behaves like standard web-based portals. On the operations side, developers can run the entire pipeline with simple Git commands. Thus, operational feasibility is excellent.

### 4.2.3. Economic feasibility
The entire stack leverages open-source software (OSS). Node, Express, React, MongoDB Community Server, Docker, Jenkins, Prometheus, and Grafana are 100% free to use. Deployment can occur on local machines or standard low-cost virtual private servers (VPS). The cost of development is minimal, making it highly economically feasible.

## 4.3. Project Plan
The development followed the Agile SDLC (Software Development Life Cycle) model, divided into distinct sprints:

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ Requirement  │ ──► │  Component   │ ──► │ DevOps & CI  │ ──► │ Testing &    │
│ Analysis     │     │  Development │     │ Pipeline     │     │ Optimization │
└──────────────┘     └──────────────┘     └──────────────┘     └──────────────┘
```

1. **Sprint 1 (Analysis & Design):** Defined requirements, established file systems, created MongoDB schemas, and planned the system layout.
2. **Sprint 2 (Core Development):** Programmed backend MVC API (endpoints for Auth, Tasks) and integrated frontend screens with React Context.
3. **Sprint 3 (DevOps Integration):** Configured Dockerfiles, constructed `docker-compose.yml`, and configured Jenkins stages.
4. **Sprint 4 (Testing & Verification):** Conducted testing, connected Prometheus/Grafana monitoring, and optimized Nginx web builds.

---

\newpage

# 5. SOFTWARE REQUIREMENT ANALYSIS

## 5.1. Introduction
The software requirements analysis lists the detailed capabilities that the TaskFlow system must provide to its end users, along with operational requirements, non-functional constraints, and runtime specifications.

## 5.2. General Description
The application serves two user classes:
1. **Regular Users:** Registered individuals who can create, edit, organize, view, and delete their own task records. Users cannot inspect other users' data.
2. **Administrators:** Highly privileged accounts capable of tracking global system usage metrics and deleting outdated user accounts.

## 5.3. Specific Requirements

### 5.3.1. Functional requirements
- **FR-1: User Registration and Login:** The system must validate email uniqueness, securely hash passwords, and return an encrypted JWT string on successful login.
- **FR-2: Task CRUD Operations:** Users must be able to perform:
  - **Create:** Add new tasks with title, details, status, priority, and due dates.
  - **Read:** Search tasks using text filters, sorting by date, and pagination pages.
  - **Update:** Change status (pending, in-progress, completed) and modify priority levels.
  - **Delete:** Safely remove tasks from the database.
- **FR-3: Admin Controls:** Admins must have access to a dashboard displaying total registered users, current task statistics, and database operations.
- **FR-4: Automated Build & Deploy (DevOps):** The system must rebuild the React application and Express services automatically when code commits are detected on the Git main branch.

### 5.3.2. Non-functional requirements
- **NFR-1: Security:** Passwords must be hashed using Bcrypt. APIs must intercept requests and reject unauthenticated users with a 401 unauthorized status code.
- **NFR-2: Performance:** Page loads and API transaction response times must stay under 500 milliseconds under ordinary operations.
- **NFR-3: Scalability:** The containerized database volume must handle millions of user collections without data loss.
- **NFR-4: Availability:** The Docker Compose configuration must leverage restart rules (`restart: unless-stopped`) to ensure maximum application uptime.

### 5.3.3. Hardware and software requirements
- **Development & Runtime Environment:**
  - **Operating System:** Windows 10/11, macOS, or Ubuntu Linux 22.04 LTS.
  - **CPU:** Dual-core 2.4GHz processor (minimum), quad-core (recommended).
  - **Memory:** 8GB RAM (minimum) to comfortably run Docker, Jenkins, and MongoDB databases concurrently.
  - **Disk Space:** 20GB free space for node modules, docker volumes, and database records.
- **Software Stack:**
  - Node.js 20+ & npm 10+
  - Docker Desktop v24+ & Docker Compose v2+
  - Jenkins v2.4+ (running locally or in container)
  - Web Browser (Chrome, Firefox, or Edge)

---

\newpage

# 6. DESIGN

## 6.1. System Design and Architecture
TaskFlow uses a highly decoupled multi-tier architectural pattern. The system consists of isolated services connected via a virtual bridge network orchestrated through Docker Compose.

```
                  ┌───────────────────────────────┐
                  │       CLIENT (Browser)        │
                  │ React Client via Vite/Tailwind│
                  └──────────────┬────────────────┘
                                 │ HTTP / JWT
                                 ▼
                  ┌───────────────────────────────┐
                  │        NGINX CONTAINER        │
                  │  (Serves built static React)  │
                  └──────────────┬────────────────┘
                                 │ Proxy Requests
                                 ▼
                  ┌───────────────────────────────┐
                  │       EXPRESS BACKEND         │
                  │   API Controllers & Router    │
                  └──────────────┬────────────────┘
                                 │ Mongoose Queries
                                 ▼
                  ┌───────────────────────────────┐
                  │       MONGODB CONTAINER       │
                  │   Persistent Data Storage     │
                  └───────────────────────────────┘
```

## 6.2. Design Notations and Schema
The database models are structured using Mongoose NoSQL Schemas with relationships mapping Users to Tasks.

### User Schema (MongoDB Collection: `users`)
| Property | Data Type | Validation Rules | Description |
| :--- | :--- | :--- | :--- |
| `name` | String | Required, Trimmed | The display name of the user |
| `email` | String | Required, Unique, Lowercase | Unique identifier used for authentication |
| `password` | String | Required, Min Length 6, Hashed | Bcrypt hashed string (hidden on standard select queries) |
| `role` | String | Enum: `['user', 'admin']` | Default role is `'user'` |
| `createdAt` | Date | Auto-populated | Records account creation timestamp |

### Task Schema (MongoDB Collection: `tasks`)
| Property | Data Type | Validation Rules | Description |
| :--- | :--- | :--- | :--- |
| `user` | ObjectId | Required, Reference to User | Links task back to its specific creator |
| `title` | String | Required, Trimmed | Heading of the task |
| `description` | String | Optional | Detailed text describing requirements |
| `status` | String | Enum: `['pending', 'in-progress', 'completed']` | Default is `'pending'` |
| `priority` | String | Enum: `['low', 'medium', 'high']` | Default is `'medium'` |
| `dueDate` | Date | Optional | Deadline timestamp |
| `createdAt` | Date | Auto-populated | Record timestamp |

## 6.3. Detailed MVC Flow
The Express backend implements the strict Model-View-Controller pattern to process requests:

```
Client Request ──► Routing ──► Auth Middleware ──► Controller ──► Model (Mongoose) ──► MongoDB
      ▲                                                                                 │
      └────────────────────────── JSON Response ◄───────────────────────────────────────┘
```

1. **Routing:** Incoming endpoints (e.g., `GET /api/tasks`) match express route definitions.
2. **Auth Middleware:** Resolves authorization headers, verifies the JWT signature, and injects the authenticated `user` object into the request body.
3. **Controller:** Triggers controller functions (like `taskController.js`), executes validation, and calls DB methods.
4. **Model:** Interacts with the Mongoose model to write, update, or fetch JSON data from MongoDB.

---

\newpage

## 6.4. Flowcharts
The flow charts below outline the User Authentication and Task Creation process.

### Authentication Flowchart
```
[Start] ──► User Inputs Email & Password ──► Encrypt Input & Check DB 
                                                       │
                                            ┌──────────┴──────────┐
                                            ▼ (Valid?)            ▼ (Invalid)
                                    [Generate JWT]        [Return 401 Error]
                                            │                     │
                                            ▼                     ▼
                                    [Save to Storage]      [Show Alert UI]
```

### Task Creation Flowchart
```
[Start] ──► Select "New Task" ──► Input Fields (Title, Priority) 
                                             │
                                     [Valid input?]
                                  ┌──────────┴──────────┐
                                  ▼ (Yes)               ▼ (No)
                         [Submit with Header JWT]  [Show Validation Alert]
                                  │
                          [Verify in Backend]
                                  │
                         [Write to MongoDB] ──► [Refresh Dashboard UI]
```

## 6.5. Pseudo Code
Below is the pseudo-code for two central operations in TaskFlow.

### 1. User JWT Login Controller Logic
```javascript
FUNCTION handleUserLogin(request, response) {
    email = request.body.email
    password = request.body.password

    // 1. Verify inputs
    IF email is empty OR password is empty THEN
        RETURN response.status(400).send("Please provide email and password")
    ENDIF

    // 2. Query user from DB including hidden password field
    user = DB.users.findOne({ email: email }).select("+password")
    
    IF user is null THEN
        RETURN response.status(401).send("Invalid email or password")
    ENDIF

    // 3. Verify password match
    isPasswordValid = Bcrypt.compare(password, user.password)
    
    IF isPasswordValid is FALSE THEN
        RETURN response.status(401).send("Invalid email or password")
    ENDIF

    // 4. Generate JWT
    token = JWT.sign({ id: user._id }, environment.JWT_SECRET, { expiresIn: '7d' })

    // 5. Send payload back
    RETURN response.status(200).json({
        success: true,
        token: token,
        user: {
            id: user._id,
            name: user.name,
            role: user.role
        }
    })
}
```

### 2. Task Query Controller with Search and Pagination
```javascript
FUNCTION getTasksForUser(request, response) {
    userId = request.user.id
    searchQuery = request.query.search OR ""
    statusFilter = request.query.status OR ""
    page = INTEGER(request.query.page) OR 1
    limit = INTEGER(request.query.limit) OR 10
    skip = (page - 1) * limit

    // Build DB Query object
    dbFilter = { user: userId }
    
    IF searchQuery is NOT EMPTY THEN
        dbFilter.title = { $regex: searchQuery, $options: 'i' }
    ENDIF

    IF statusFilter is NOT EMPTY THEN
        dbFilter.status = statusFilter
    ENDIF

    // Fetch matching data from MongoDB
    tasks = DB.tasks.find(dbFilter)
                    .sort({ createdAt: -1 })
                    .skip(skip)
                    .limit(limit)

    totalTasks = DB.tasks.countDocuments(dbFilter)

    RETURN response.status(200).json({
        tasks: tasks,
        currentPage: page,
        totalPages: CEIL(totalTasks / limit),
        totalTasks: totalTasks
    })
}
```

---

\newpage

# 7. TESTING

## 7.1. Functional Testing
Functional testing was executed systematically to ensure that all core API end-points and frontend UI operations perform precisely according to requirements. 

| Feature Tested | Input Given | Expected Output | Status |
| :--- | :--- | :--- | :--- |
| **User Sign-up** | Valid Email, Password, Name | User added to database, JWT returned | **PASSED** |
| **Login Validation** | Incorrect email/password | "Invalid email or password" 401 code | **PASSED** |
| **Task Creation** | Title: "Write Report", Priority: "High" | Task added to database linked to active User | **PASSED** |
| **Admin Route Block** | Non-admin token accessing `/admin` | "Access denied. Admins only." 403 status | **PASSED** |

## 7.2. Structural Testing
Structural testing (White-box testing) focused on ensuring backend code coverage, checking error handling pathways, and reviewing authentication conditional blocks:
- **Path Coverage:** We verified that all branches of the JWT `protect` middleware—such as missing auth headers, invalid headers, expired tokens, and missing user databases—correctly throw 401 status errors instead of letting execution fall through.
- **MongoDB Validation Coverage:** Checked that inputs violating Mongoose schemas (like task models omitting a `title` or using status strings outside the enum) correctly trigger schema errors and return readable 400 Bad Request messages.

## 7.3. Levels of Testing
The following levels of testing were systematically applied:
1. **Unit Testing:** Individual Javascript functions (like utility date formatting helpers and token generation utilities) were tested locally to ensure expected input-output mappings.
2. **Integration Testing:** Evaluated interactions between Express middleware, database controllers, and MongoDB collections.
3. **System Testing:** The fully containerized Docker Compose application was run locally. Evaluated that frontend calls execute real-time backend updates and save tasks correctly on the MongoDB server volume.
4. **Acceptance Testing:** Verified the system against functional user expectations, checking that tasks paginate cleanly and page views match responsive designs.

## 7.4. Testing the Project
The Jenkins automation server carries out testing tasks on every code modification using a declarative pipeline block.

```
Jenkins Trigger ──► Checkout Code ──► Parallel Dependency Install ──► Parallel Tests Execution (Unit & API)
                                                                                  │
                                                                                  ▼
                                                                        [All tests passed]
                                                                                  │
                                                                                  ▼
                                                                        [Continue Docker Build]
```

Under the test stage, Jenkins executes npm scripts sequentially:
```bash
# Backend Test Trigger
cd backend
npm test

# Frontend Test Trigger
cd frontend
npm test
```
The application backend utilizes Node.js's built-in, lightweight assertion test library to execute tests, ensuring zero overhead in CI/CD pipeline run times.

---

\newpage

# 8. IMPLEMENTATION

## 8.1. Implementation of the Project
TaskFlow is implemented as a multi-container stack orchestrated via Docker Compose. The environment is defined in the root folder via `docker-compose.yml`, allocating services across isolated containers running inside a secure virtual bridge network called `taskflow-net`.

The services included in the production stack are:
1. **`taskflow-mongodb`:** Houses the document storage engine on port `27017`. Its data is mounted persistently via a local Docker volume (`mongo_data`) to prevent data loss when containers are stopped.
2. **`taskflow-backend`:** Builds and hosts the Express API server on port `5000`. It depends on MongoDB starting up first.
3. **`taskflow-frontend`:** Builds and serves the React single page application using a lightweight Nginx container running on port `3000`.
4. **Monitoring Add-ons:** Spins up isolated Prometheus (`v2.54.1` on port `9090`) and Grafana (`v11.3.0` on port `3001`) servers to collect and visualize active telemetry.

```yaml
# docker-compose.yml snippet
services:
  mongodb:
    image: mongo:7
    container_name: taskflow-mongodb
    volumes:
      - mongo_data:/data/db
    networks:
      - taskflow-net

  backend:
    build: ./backend
    container_name: taskflow-backend
    ports:
      - "5000:5000"
    environment:
      MONGODB_URI: mongodb://mongodb:27017/taskflow
    depends_on:
      - mongodb
    networks:
      - taskflow-net

  frontend:
    build: ./frontend
    container_name: taskflow-frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
    networks:
      - taskflow-net
```

## 8.2. Conversion Plan
Transitioning from traditional manual deployment structures to TaskFlow's DevOps-automated deployment is managed via a **Direct Cutover** plan:

```
[Old Manual System] ──► [Install Docker & Jenkins] ──► [Build Multi-Containers] ──► [Active Live Switch]
```

1. **Infrastructure Provisioning:** Install the Docker engine, Docker Compose plugin, and Jenkins server on the host machine.
2. **Database Import:** Export existing task databases into JSON format and import them into the new Docker MongoDB persistent volume using standard tools.
3. **Pipeline Configuration:** Set up the Git repository webhook to point to the Jenkins server.
4. **Live Switch:** Execute `docker compose up -d` to launch the containerized application. The new system instantly takes over, running with absolute zero configuration.

## 8.3. Post-Implementation and Software Maintenance
To keep the TaskFlow system reliable, fast, and healthy after deployment, we use a clear post-implementation plan:
- **Continuous Integration (CI):** Every fix or upgrade is verified by Jenkins. If code changes fail tests, the pipeline alerts the developer and halts deployment to avoid live errors.
- **Log Management & Docker Restarts:** We use standard log-rotation configurations and restart rules (`restart: unless-stopped`) to ensure that containers automatically boot back up after server restarts.
- **Telemetry Observability:** Using Grafana metrics, developers can watch API resource patterns and preemptively scale memory allocations before performance degradation occurs.

---

\newpage

# 9. PROJECT LEGACY

## 9.1. Current Status of the Project
TaskFlow has successfully reached a production-ready, highly automated state:
- All core MERN modules—including JWT authentication, CRUD services, administrative views, and metrics tracking—are fully operational.
- The multi-container environment builds and runs cleanly via single-command docker compositions.
- The Jenkins CI/CD system automates checkout, dependency installations, backend and frontend test processes, and triggers fresh local deployments without manual intervention.

## 9.2. Remaining Areas of Concern
While highly performant, future iterations can target the following upgrade paths:
1. **Container Orchestration (Kubernetes):** Transition from Docker Compose to Kubernetes (k8s) manifests to manage large-scale multi-node clusters and enable zero-downtime rolling upgrades.
2. **Production Domain Integration (HTTPS):** Incorporate Let's Encrypt SSL certificates into Nginx to route all production network traffic securely over port `443`.
3. **Advanced Access Roles:** Expand authorization to support team-wide collaboration spaces, workspaces, and guest access roles.

## 9.3. Technical and Managerial Lessons Learnt
The process of constructing TaskFlow provided major software engineering lessons:
- **The Power of Decoupling (MVC):** Designing decoupled layers makes debugging much simpler. If a database schema changes, client layouts remain completely unaffected due to the MVC design.
- **Infrastructure as Code (IaC):** Writing configuration files (like `docker-compose.yml` and `Jenkinsfile`) as code files eliminates deployment errors. It guarantees that the staging, testing, and production servers run identically.
- **The Value of Automated Guardrails:** Integrating unit testing directly into Jenkins ensures that bugs are caught immediately, saving days of manual testing effort.

---

\newpage

# 11. SOURCE CODE OR SYSTEM SNAPSHOTS

Here are key files that define the build, orchestration, and continuous integration pipelines of TaskFlow.

### 1. Root Docker Compose Orchestration (`docker-compose.yml`)
```yaml
services:
  mongodb:
    image: mongo:7
    container_name: taskflow-mongodb
    restart: unless-stopped
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db
    environment:
      MONGO_INITDB_DATABASE: taskflow
    networks:
      - taskflow-net

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: taskflow-backend
    restart: unless-stopped
    ports:
      - "5000:5000"
    environment:
      NODE_ENV: production
      PORT: 5000
      MONGODB_URI: mongodb://mongodb:27017/taskflow
      JWT_SECRET: change_me_in_production_use_long_random_string
      JWT_EXPIRES_IN: 7d
      CLIENT_URL: http://localhost:3000
    depends_on:
      - mongodb
    networks:
      - taskflow-net

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
      args:
        VITE_API_URL: http://localhost:5000/api
    container_name: taskflow-frontend
    restart: unless-stopped
    ports:
      - "3000:80"
    depends_on:
      - backend
    networks:
      - taskflow-net

volumes:
  mongo_data:

networks:
  taskflow-net:
    driver: bridge
```

### 2. Jenkins Automated Pipeline (`Jenkinsfile`)
```groovy
pipeline {
    agent any

    environment {
        DOCKER_IMAGE_BACKEND = 'taskflow-backend'
        DOCKER_IMAGE_FRONTEND = 'taskflow-frontend'
        BUILD_TAG = "${env.BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Pulling code from GitHub...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            parallel {
                stage('Backend Install') {
                    steps {
                        dir('backend') {
                            sh 'npm install'
                        }
                    }
                }
                stage('Frontend Install') {
                    steps {
                        dir('frontend') {
                            sh 'npm install'
                        }
                    }
                }
            }
        }

        stage('Test') {
            parallel {
                stage('Backend Tests') {
                    steps {
                        dir('backend') {
                            sh 'npm test'
                        }
                    }
                }
                stage('Frontend Tests') {
                    steps {
                        dir('frontend') {
                            sh 'npm test'
                        }
                    }
                }
            }
        }

        stage('Build Frontend') {
            steps {
                dir('frontend') {
                    sh 'npm run build'
                }
            }
        }

        stage('Docker Build') {
            steps {
                script {
                    sh "docker build -t ${DOCKER_IMAGE_BACKEND}:${BUILD_TAG} ./backend"
                    sh "docker build -t ${DOCKER_IMAGE_FRONTEND}:${BUILD_TAG} ./frontend"
                    sh "docker tag ${DOCKER_IMAGE_BACKEND}:${BUILD_TAG} ${DOCKER_IMAGE_BACKEND}:latest"
                    sh "docker tag ${DOCKER_IMAGE_FRONTEND}:${BUILD_TAG} ${DOCKER_IMAGE_FRONTEND}:latest"
                }
            }
        }

        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                echo 'Deploying with docker-compose...'
                sh '''
                    docker compose down || true
                    docker compose up -d --build
                '''
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check logs above.'
        }
        always {
            cleanWs()
        }
    }
}
```

---

\newpage

# 12. BIBLIOGRAPHY

1. **Flanagan, D.** (2020). *JavaScript: The Definitive Guide (7th Edition)*. O'Reilly Media.
2. **Chacon, S., & Straub, B.** (2014). *Pro Git (2nd Edition)*. Apress.
3. **Turnbull, J.** (2014). *The Docker Book: Containerization is the new virtualization*. James Turnbull.
4. **Smart, J. F.** (2011). *Jenkins: The Definitive Guide*. O'Reilly Media.
5. **MongoDB Inc.** (2025). *MongoDB Documentation: Operations, Indexes, and Schemas Reference*. Retrieved from https://www.mongodb.com/docs/
6. **ExpressJS Group** (2025). *Express Routing Guide & MVC Middleware Implementations*. Retrieved from https://expressjs.com/
7. **React Development Team** (2025). *React 18 State Hook Patterns, Routing context, and Vite Builds*. Retrieved from https://react.dev/
