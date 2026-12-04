
# Task Manager

A full-stack task management application built with React, TypeScript, Node.js, Express, and PostgreSQL.

## Overview

Task Manager is a single-page application designed to help users organize, prioritize, and track their daily tasks.

This project also serves as a practical full-stack development refresher, emphasizing TypeScript fundamentals, RESTful API development, relational databases, automated testing, and maintainable application architecture.

**Project Status:** In Development

## Features

### Implemented

- React and TypeScript frontend foundation
- Express and TypeScript backend foundation
- Type-safe task data models
- PostgreSQL database schema
- Database connection pooling
- Environment-based configuration
- API and database health endpoints
- Retrieve all tasks through the REST API
- Convert database timestamps to ISO-formatted strings
- Map database column names to camelCase API properties
- Handle task retrieval errors

### Planned

- Create, read, update, and delete tasks
- Mark tasks as completed or pending
- Assign low, medium, or high priorities
- Filter and sort tasks
- Display task completion statistics
- Client-side and server-side validation
- Loading and error states
- Responsive user interface
- Automated testing

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Styling | CSS |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL |
| Database Access | node-postgres (pg) |
| Testing (Planned) | Vitest |
| Version Control | Git, GitHub |
| Development Environment | Ubuntu WSL, VS Code |

## Application Architecture

The application follows a three-tier architecture with separate presentation, application, and data layers.

```text
React Frontend
      |
      | HTTP / JSON
      v
Express REST API
      |
      v
Routes
      |
      v
Controllers
      |
      v
Repositories
      |
      | Parameterized SQL
      v
PostgreSQL
```

The backend uses a separation-of-concerns approach to improve maintainability, readability, and testability.

The route, controller, and repository layers are currently being implemented.

## Repository Structure

```text
task-manager/
├── client/                          # React frontend
├── database/
│   └── schema.sql                   # Database schema
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts          # PostgreSQL connection pool
│   │   ├── controllers/
│   │   │   └── task.controller.ts   # Request and response handling
│   │   ├── repositories/
│   │   │   └── task.repository.ts   # Database queries
│   │   ├── routes/
│   │   │   └── task.routes.ts       # Task API endpoints
│   │   ├── types/
│   │   │   └── task.ts              # TypeScript data models
│   │   └── index.ts                 # Express entry point
│   ├── .env.example                 # Environment template
│   ├── package.json                 # Backend dependencies and scripts
│   ├── package-lock.json            # Backend dependency lock file
│   └── tsconfig.json                # TypeScript configuration
├── .gitignore                       # Git exclusion rules
└── README.md                        # Project documentation
```

## Getting Started

### Prerequisites

- Node.js with native TypeScript type stripping support
- npm
- PostgreSQL
- Git

The project is being developed using Node.js 26 and PostgreSQL 18.

### 1. Clone the Repository

```bash
git clone https://github.com/StephenthatsPH/task-manager.git
cd task-manager
```

### 2. Install Dependencies

Install frontend dependencies:

```bash
cd client
npm ci
cd ..
```

Install backend dependencies:

```bash
cd server
npm ci
cd ..
```

### 3. Configure PostgreSQL

Connect to PostgreSQL using an administrative account.

```bash
sudo -u postgres psql
```

Create a dedicated application user:

```sql
CREATE ROLE task_manager_user WITH LOGIN;
```

Set the user's password:

```sql
\password task_manager_user
```

Create the application database:

```sql
CREATE DATABASE task_manager OWNER task_manager_user;
```

Exit PostgreSQL:

```sql
\q
```

From the project root, initialize the database schema:

```bash
psql -h localhost -U task_manager_user -d task_manager -v ON_ERROR_STOP=1 -f database/schema.sql
```

### 4. Configure Environment Variables

Create a local environment file using the provided template:

```bash
cp server/.env.example server/.env
```

Update `server/.env` with your database credentials.

```dotenv
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager
DB_USER=task_manager_user
DB_PASSWORD=your_password
```

Never commit actual credentials or environment files containing secrets to version control.

### 5. Start the Backend

From the project root:

```bash
cd server
npm run dev
```

The backend runs at:

http://localhost:3000

### 6. Start the Frontend

Open a separate terminal from the project root:

```bash
cd client
npm run dev
```

The frontend runs at:

http://localhost:5173

## API Endpoints

### Health Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/health | Check API availability |
| GET | /api/health/db | Check database connectivity |

### Task Endpoints

The following table tracks the implementation status of the task API.

| Method | Endpoint | Description | Status |
| --- | --- | --- | --- |
| GET | /api/tasks | Retrieve all tasks | Implemented |
| GET | /api/tasks/:id | Retrieve a specific task | Planned |
| POST | /api/tasks | Create a task | Planned |
| PATCH | /api/tasks/:id | Update a task | Planned |
| DELETE | /api/tasks/:id | Delete a task | Planned |

## Database Design

The application uses a PostgreSQL `tasks` table.

| Column | Type | Description |
| --- | --- | --- |
| id | INTEGER | Primary key |
| title | VARCHAR(150) | Task title |
| description | TEXT | Task description |
| priority | TEXT | Low, medium, or high |
| completed | BOOLEAN | Completion status |
| created_at | TIMESTAMPTZ | Creation timestamp |
| updated_at | TIMESTAMPTZ | Last modification timestamp |

Database constraints enforce valid priority values and non-empty task titles.

## Development Principles

- TypeScript strict mode
- Separation of concerns
- Parameterized SQL queries
- Runtime input validation
- Consistent API responses
- Secure environment variable management
- Automated testing
- Incremental development
- Meaningful Git commits

## Code Quality

Run backend TypeScript checks:

```bash
cd server
npm run typecheck
```

Run frontend linting:

```bash
cd client
npm run lint
```

Verify the frontend production build:

```bash
cd client
npm run build
```

Run each command from the appropriate directory.

Automated testing with Vitest will be introduced as development progresses.

## Development Roadmap

- [x] Phase 1: Project initialization
- [x] Phase 2: TypeScript data models
- [x] Phase 3: PostgreSQL integration
- [ ] Phase 4: Backend CRUD REST API
- [ ] Phase 5: React frontend
- [ ] Phase 6: Full-stack integration
- [ ] Phase 7: Styling and functionality
- [ ] Phase 8: Testing and finalization

## Learning Objectives

- Strengthen JavaScript and TypeScript fundamentals
- Build maintainable React applications
- Develop RESTful APIs using Express
- Work directly with PostgreSQL and SQL
- Understand asynchronous programming
- Implement runtime validation and error handling
- Develop automated testing skills
- Practice professional Git and GitHub workflows

## Author

Stephen Nerby

- [GitHub](https://github.com/StephenthatsPH)
- [LinkedIn](https://www.linkedin.com/in/stephen-nerby/)
