# TaskFlow Frontend

## 1. Overview
TaskFlow is a production-style task management frontend built as a green-themed SaaS experience for project planning, execution, and task tracking.

What it does:
- authenticates users with a mock JWT flow
- lists projects and project health summaries
- opens a project-level task board with filtering by status and assignee
- supports create, edit, delete, and optimistic task updates
- allows project status updates directly from the project detail screen
- simulates a realistic backend using MSW with latency, auth checks, and structured errors

Tech stack:
- React 19
- Vite
- TypeScript
- Redux Toolkit
- RTK Query
- React Router
- Tailwind CSS v4
- MSW (Mock Service Worker)
- Docker / Docker Compose for local review

## 2. Architecture Decisions
### Why this structure
I used a feature-first structure to keep related API logic, pages, hooks, and components close together. The project is intentionally split into:
- `src/app` for store, routes, and global UI state
- `src/features/*` for domain behavior such as auth, projects, and tasks
- `src/components/ui` for reusable visual primitives only
- `src/lib` for shared utilities, storage helpers, and types
- `src/mocks` for the mock backend

This keeps responsibilities clear:
- RTK Query owns all server state
- Redux slices own UI-only state like the current project, filters, and modal state
- local component state owns transient form input
- presentation components do not fetch data directly

### Why RTK Query
RTK Query was the right fit here because the app is API-driven and needs:
- loading and error state per endpoint
- cache invalidation across projects and tasks
- optimistic updates for task changes
- a single source of truth for server data

### Why MSW
MSW lets the frontend behave like it is integrated with a real backend without adding a real service yet. That made it possible to model:
- latency
- auth headers
- `400/401/403/404` responses
- realistic CRUD flows

### Tradeoffs made
- I kept the backend fully mocked and in-memory. That speeds up review and keeps the repo focused on frontend architecture, but data resets when the app restarts.
- I used a single seeded user flow instead of multi-user roles/permissions. That keeps the demo focused and avoids spending time on authorization branches that were not core to the UI exercise.
- I did not add a full form library. For this scope, local state plus explicit validation kept the forms easy to read and avoided extra abstraction.
- I did not build automated tests yet. The architecture is test-friendly, but I prioritized production UI quality, API modeling, and reviewer experience first.

### Intentionally left out
- real backend and persistence
- migrations or database schema work
- project creation/edit modal reuse beyond current needs
- advanced accessibility polish like full keyboard trapping in the modal
- a mobile sidebar drawer interaction for the navbar menu button

## 3. Running Locally
Assumption: the reviewer has Docker and Docker Compose available, and nothing else installed.

```bash
git clone https://github.com/Gobind557/greeninTodo.git
cd greeninTodo
docker compose up --build
```

App available at:
- `http://localhost:4173`

Notes:
- no `.env` file is required for this mocked frontend
- the app is served from the production Vite preview build inside Docker
- MSW runs in the browser and intercepts `http://localhost:4000/*` requests locally

## 4. Running Migrations
No migrations are required.

Reason:
- this repository uses MSW with in-memory mock data, not a database-backed backend
- all seeded auth, project, and task data lives in the mock handler layer

## 5. Test Credentials
Use these seeded credentials to sign in immediately:

- Email: `test@example.com`
- Password: `password123`

## 6. API Reference
All endpoints are mocked by MSW and use the base URL:
- `http://localhost:4000`

### Auth
#### `POST /auth/login`
Request:
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

Success response:
```json
{
  "token": "mock-jwt-token",
  "user": {
    "id": "user-1",
    "name": "Aarav Sharma",
    "email": "test@example.com"
  }
}
```

#### `POST /auth/register`
Request:
```json
{
  "name": "New User",
  "email": "new@example.com",
  "password": "password123"
}
```

Success response:
```json
{
  "token": "mock-jwt-token",
  "user": {
    "id": "user-1",
    "name": "New User",
    "email": "new@example.com"
  }
}
```

### Projects
#### `GET /projects`
Returns all projects.

#### `POST /projects`
Request:
```json
{
  "name": "Carbon Ops Dashboard",
  "description": "Track green delivery and sustainability KPIs."
}
```

#### `GET /projects/:id`
Returns a single project.

#### `PATCH /projects/:id`
Request example:
```json
{
  "status": "completed"
}
```

#### `DELETE /projects/:id`
Response:
```json
{
  "success": true
}
```

### Tasks
#### `GET /projects/:id/tasks`
Returns all tasks for a project.

#### `POST /projects/:id/tasks`
Request:
```json
{
  "title": "Finalize launch checklist",
  "description": "Confirm release messaging and QA handoff.",
  "status": "todo",
  "priority": "high",
  "assignee": "Priya Mehta",
  "dueDate": "2026-04-20"
}
```

#### `PATCH /tasks/:id`
Request example:
```json
{
  "status": "done"
}
```

#### `DELETE /tasks/:id`
Response:
```json
{
  "success": true
}
```

### Error shape
`400` validation error:
```json
{
  "error": "validation failed",
  "fields": {
    "title": "Title is required"
  }
}
```

`401` unauthorized:
```json
{
  "error": "unauthorized"
}
```

`403` forbidden:
```json
{
  "error": "forbidden"
}
```

`404` not found:
```json
{
  "error": "not found"
}
```

## 7. What I'd Do With More Time
If I kept pushing this toward a fuller production implementation, I would focus on the following:

- add automated tests for RTK Query services, route protection, and critical UI flows
- persist the selected project and auth session more explicitly across tabs and reloads
- add optimistic updates for project status changes, not just task updates
- improve accessibility with keyboard focus trapping, ARIA announcements, and better screen reader labels
- build a proper mobile sidebar drawer interaction for the navbar menu button
- add a richer project management surface: edit project details, archive projects, and confirm destructive actions with a dedicated modal
- create a small API collection or OpenAPI spec for the mocked endpoints
- introduce visual regression checks to protect the design system as the UI grows
