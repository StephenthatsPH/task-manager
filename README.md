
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
- Retrieve individual tasks by ID
- Validate task IDs before querying the database
- Parameterized SQL queries to prevent SQL injection
- Reusable database row mapping
- Convert database timestamps to ISO-formatted strings
- Map database column names to camelCase API properties
- Handle invalid IDs and nonexistent tasks
- Handle task retrieval errors

### Planned

- Create new tasks
- Update existing tasks
- Delete tasks
- Mark tasks as completed or pending
- Assign low, medium, or high priorities through the UI
- Filter and sort tasks
- Display task completion statistics
- Client-side and server-side form validation
- Centralized API error handling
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

### Layer Responsibilities

- **Frontend:** Displays application data and handles user interactions.
- **Routes:** Define API endpoints and connect requests to controllers.
- **Controllers:** Validate requests, coordinate operations, and return HTTP responses.
- **Repositories:** Execute database queries and transform database records into application data models.
- **Database:** Stores task records and enforces data integrity.

The backend layers are operational for task retrieval. Frontend integration is planned.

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
│   │   │   └── task.repository.ts   # Database queries and row mapping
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

From the project root, install frontend and backend dependencies:

```bash
npm --prefix client ci
npm --prefix server ci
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
npm --prefix server run dev
```

The backend runs at:

http://localhost:3000

### 6. Start the Frontend

Open a separate terminal from the project root:

```bash
npm --prefix client run dev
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
| GET | /api/tasks/:id | Retrieve a specific task | Implemented |
| POST | /api/tasks | Create a task | Planned |
| PATCH | /api/tasks/:id | Update a task | Planned |
| DELETE | /api/tasks/:id | Delete a task | Planned |

### Retrieve All Tasks

```http
GET /api/tasks
```

Returns an array of task objects ordered by ascending ID.

Example response:

```json
[
  {
    "id": 2,
    "title": "Learn TypeScript",
    "description": "Review TypeScript fundamentals",
    "priority": "high",
    "completed": false,
    "createdAt": "2026-12-04T03:00:00.000Z",
    "updatedAt": "2026-12-04T03:00:00.000Z"
  }
]
```

If no tasks exist, the endpoint returns an empty array.

### Retrieve an Individual Task

```http
GET /api/tasks/3
```

Example response:

```json
{
  "id": 3,
  "title": "Practice SQL",
  "description": "Complete SQL CRUD exercises",
  "priority": "medium",
  "completed": true,
  "createdAt": "2026-12-04T03:00:00.000Z",
  "updatedAt": "2026-12-04T03:00:00.000Z"
}
```

Task IDs must be positive integers within PostgreSQL's INTEGER range of 1 through 2147483647.

Example invalid ID response:

```json
{
  "message": "Invalid task ID"
}
```

Example nonexistent task response:

```json
{
  "message": "Task not found"
}
```

The example IDs and timestamps are illustrative.

### HTTP Status Codes

| Status Code | Description |
| --- | --- |
| 200 OK | Request completed successfully |
| 400 Bad Request | Invalid request input |
| 404 Not Found | Requested task does not exist |
| 500 Internal Server Error | Unexpected server or database error |

## Database Design

The application uses a PostgreSQL `tasks` table.

| Column | Type | Description |
| --- | --- | --- |
| id | INTEGER | Auto-generated primary key |
| title | VARCHAR(150) | Task title |
| description | TEXT | Task description |
| priority | TEXT | Low, medium, or high |
| completed | BOOLEAN | Completion status |
| created_at | TIMESTAMPTZ | Creation timestamp |
| updated_at | TIMESTAMPTZ | Last modification timestamp |

### Database Constraints

- Each task has a unique, automatically generated ID.
- Task titles cannot be empty.
- Task titles cannot exceed 150 characters.
- Task descriptions default to an empty string.
- Priority must be low, medium, or high.
- Priority defaults to medium.
- Tasks default to an incomplete status.
- Creation and modification timestamps default to the current time.

### Naming Conventions

The database uses snake_case column names, while the application uses camelCase property names.

| Database | Application |
| --- | --- |
| created_at | createdAt |
| updated_at | updatedAt |

SQL aliases and a reusable mapping function transform database records into consistent application data models.

## TypeScript Data Models

The application uses TypeScript to define consistent task data structures.

```ts
export const PRIORITIES = [
  "low",
  "medium",
  "high"
] as const;

export type Priority = (typeof PRIORITIES)[number];

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CreateTaskInput = Pick<
  Task,
  "title" | "description" | "priority"
>;

export type UpdateTaskInput = Partial<
  Pick<
    Task,
    "title" | "description" | "priority" | "completed"
  >
>;
```

TypeScript union types and constant assertions are used instead of TypeScript enums.

Utility types such as `Pick`, `Partial`, and `Omit` help reduce duplication and maintain consistent data structures.

## Security and Validation

Current backend security and validation practices include:

- Parameterized SQL queries
- Runtime task ID validation
- PostgreSQL integer range validation
- Environment-based database credentials
- Database-level constraints
- Generic client-facing server error messages
- Detailed server-side error logging

TypeScript provides compile-time type checking but does not replace runtime input validation.

Authentication and authorization are outside the scope of this refresher project. The application is intended for local development and learning.

## Development Principles

- TypeScript strict mode
- Separation of concerns
- Don't Repeat Yourself (DRY)
- Reusable functions
- Parameterized SQL queries
- Runtime input validation
- Early returns and guard clauses
- Consistent API responses
- Secure environment variable management
- Incremental development
- Meaningful Git commits
- Automated testing as development progresses

## Code Quality

Run the following commands from the project root.

### Backend TypeScript Check

```bash
npm --prefix server run typecheck
```

### Frontend Linting

```bash
npm --prefix client run lint
```

### Frontend Production Build

```bash
npm --prefix client run build
```

## Testing

### Manual API Testing

The following task retrieval scenarios have been manually tested:

- Retrieve tasks from an empty database.
- Retrieve tasks from a populated database.
- Verify database timestamp conversion.
- Retrieve an existing task by ID.
- Return 404 for a nonexistent task.
- Return 400 for non-numeric IDs.
- Return 400 for negative IDs.
- Return 400 for decimal IDs.
- Return 400 for zero.
- Return 400 for IDs exceeding the database integer range.

### Example Test Commands

Retrieve all tasks:

```bash
curl -i http://localhost:3000/api/tasks
```

Retrieve an individual task:

```bash
curl -i http://localhost:3000/api/tasks/3
```

Test an invalid task ID:

```bash
curl -i http://localhost:3000/api/tasks/abc
```

Test a nonexistent task:

```bash
curl -i http://localhost:3000/api/tasks/999999
```

Automated testing with Vitest and database failure testing will be introduced as development progresses.

## Git Workflow

Each completed feature follows an incremental development workflow:

1. Define feature requirements.
2. Implement the feature.
3. Run TypeScript checks.
4. Test expected functionality.
5. Update documentation.
6. Review Git changes.
7. Commit the completed feature.
8. Push changes to GitHub.

### Commit Conventions

The project follows Conventional Commits.

| Prefix | Purpose |
| --- | --- |
| feat | New functionality |
| fix | Bug fixes |
| docs | Documentation changes |
| refactor | Code restructuring |
| test | Automated tests |
| style | Code formatting |
| chore | Configuration and maintenance |
| perf | Performance improvements |

## Development Roadmap

### Phase 1: Project Initialization

- [x] Initialize Git repository
- [x] Configure React and TypeScript
- [x] Configure Node.js and Express
- [x] Configure development scripts

### Phase 2: TypeScript Data Models

- [x] Define Task interface
- [x] Define priority union type
- [x] Define CreateTaskInput
- [x] Define UpdateTaskInput

### Phase 3: PostgreSQL Integration

- [x] Configure PostgreSQL
- [x] Create application database and user
- [x] Define database schema
- [x] Configure database connection pool
- [x] Implement database health endpoint

### Phase 4: Backend CRUD REST API

- [x] Implement routes, controllers, and repositories
- [x] Retrieve all tasks
- [x] Extract reusable task row mapper
- [x] Retrieve individual tasks by ID
- [x] Validate task IDs
- [x] Implement parameterized retrieval queries
- [ ] Create tasks
- [ ] Update tasks
- [ ] Delete tasks
- [ ] Validate task request bodies
- [ ] Implement centralized error handling

### Phase 5: React Frontend

- [ ] Create application component structure
- [ ] Implement task list
- [ ] Implement task creation form
- [ ] Implement task editing
- [ ] Implement task deletion
- [ ] Implement completion status controls

### Phase 6: Full-Stack Integration

- [ ] Connect React frontend to REST API
- [ ] Implement asynchronous API requests
- [ ] Implement loading states
- [ ] Implement error states
- [ ] Synchronize frontend state with database records

### Phase 7: Styling and Functionality

- [ ] Implement responsive CSS styling
- [ ] Implement task filtering
- [ ] Implement task sorting
- [ ] Implement priority indicators
- [ ] Implement task completion statistics
- [ ] Improve accessibility

### Phase 8: Testing and Finalization

- [ ] Configure Vitest
- [ ] Implement unit tests
- [ ] Implement API integration tests
- [ ] Test database failure scenarios
- [ ] Perform final application review
- [ ] Finalize project documentation

## Learning Objectives

- Strengthen JavaScript and TypeScript fundamentals
- Build maintainable React applications
- Develop RESTful APIs using Express
- Work directly with PostgreSQL and SQL
- Understand asynchronous programming and promises
- Understand relational database design
- Implement runtime validation and error handling
- Practice secure database access
- Develop automated testing skills
- Improve debugging and troubleshooting skills
- Practice professional Git and GitHub workflows

## Author

Stephen Nerby

- [GitHub](https://github.com/StephenthatsPH)
- [LinkedIn](https://www.linkedin.com/in/stephen-nerby/)
