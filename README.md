# Plannr

Plannr is a full MERN task manager built from `PRD.md`.

Tagline: **Plan better. Do more.**

## Apps

- `client/` - React, Vite, Tailwind CSS
- `server/` - Node.js, Express, MongoDB, JWT

## Features

- Register, login, logout, and protected routes
- Task CRUD with title, description, status, priority, category, and deadline
- Quick status updates from task cards
- Dashboard stats: total, done, overdue, and today
- Filter by status, priority, category, sort order, and debounced title search
- Responsive dashboard UI following the Plannr design system
- Toast notifications, loading states, empty states, and delete confirmation

## Local Setup

Install both apps from the root:

```bash
npm.cmd run install:all
```

```bash
cd server
npm.cmd install
copy .env.example .env
npm.cmd run dev
```

```bash
cd client
npm.cmd install
copy .env.example .env
npm.cmd run dev
```

Backend `.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/plannr
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Frontend `.env`:

```env
VITE_API_URL=http://localhost:5000
```

## Quality Checks

From the root:

```bash
npm.cmd run lint
npm.cmd run build
```

Or per app:

```bash
cd server
npm.cmd run lint
```

```bash
cd client
npm.cmd run lint
npm.cmd run build
```

## Deployment Notes

- Deploy with `render.yaml`, or create services manually in Render.
- Deploy `server/` as a Render Web Service.
- Deploy `client/` as a Render Static Site.
- Set backend environment variables in Render.
- Set `VITE_API_URL` on the frontend to the deployed backend URL.
- Keep `client/public/_redirects` for React Router fallback routing.

## Commit Message

`chore: add root scripts and Render deployment blueprint`
