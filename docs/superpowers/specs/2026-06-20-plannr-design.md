# Plannr Design Spec

## Scope

Build Plannr as a full MERN task manager matching `PRD.md`: React/Vite frontend, Express/MongoDB backend, JWT authentication, task CRUD, filtering, search, dashboard metrics, responsive UI, and production-oriented deployment defaults.

## Architecture

The project is split into `client/` and `server/` to keep frontend and backend deployable as separate Render services. This matches the PRD and keeps API boundaries explicit. The root remains lightweight and only documents the two apps.

Backend responsibilities:
- Express API under `/api`.
- MongoDB persistence through Mongoose models.
- JWT auth middleware for protected task routes.
- Request validation through `express-validator`.
- Central error middleware for consistent JSON errors.
- Task query support for status, priority, category, search, sort, page, and limit.

Frontend responsibilities:
- React Router pages for login, register, dashboard, and task detail.
- Axios API client with token injection and unauthorized handling.
- Auth context for token/user lifecycle.
- TanStack Query for task server state and cache invalidation.
- React Hook Form plus Zod for client-side validation.
- Tailwind-based Plannr design system from the PRD.

## Data Flow

Auth:
1. Register/login sends credentials to `/api/auth`.
2. Server returns token and safe user payload.
3. Client stores token in `localStorage`, loads `/api/auth/me`, and protects private routes.

Tasks:
1. Dashboard reads filters/search state.
2. TanStack Query calls `GET /api/tasks` and `GET /api/tasks/stats`.
3. Create, update, delete, and status changes mutate the API.
4. Successful mutations invalidate task and stats queries.

## UI Design

The UI follows the Plannr PRD: violet primary actions, coral accent, semantic task badges, Inter typography, fixed desktop sidebar, responsive mobile header, metric cards, filter bar, and vertical task cards with a priority rail.

The interface is intentionally utilitarian rather than a landing page. The first screen after login is the working dashboard because this is a productivity tool.

## Error Handling

Server validation failures return `400` with field-level messages where possible. Unauthorized requests return `401`. Missing records return `404`. Unhandled errors are normalized by middleware and hide stack traces in production.

Client forms show field errors inline. API errors surface through toast notifications. Destructive deletes require confirmation.

## Trade-offs

The implementation uses access tokens in `localStorage` because the PRD requests it and it keeps the portfolio flow simple. For a higher-security production app, httpOnly cookies plus refresh token rotation would be safer but add deployment and CSRF complexity.

The dashboard requests stats separately from the task list. This keeps the endpoints focused and cacheable, at the cost of one extra request. TanStack Query makes the parallel fetch cheap and easy to reason about.

## Verification

Minimum verification:
- Install dependencies for both apps.
- Run backend dev server.
- Run frontend dev server.
- Build frontend with `npm run build`.
- Manually test register, login, create task, edit task, update status, delete task, filters, search, and protected route redirect.
