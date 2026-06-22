# Plannr Phase 4 — Polish & Deploy Prep

## Overview
Complete Phase 4 of the Plannr task manager: functional sidebar navigation, mobile menu, Framer Motion animations, UI polish, and deployment preparation.

## 1. Sidebar Navigation & Routes

Four functional routes:

| Nav Item | Route | Page | Content |
|---|---|---|---|
| Dashboard | `/` | DashboardPage | Stats + filter bar + all tasks (existing) |
| My Tasks | `/tasks` | TasksPage | Task list with filter bar (no stats) |
| Upcoming | `/upcoming` | UpcomingPage | Tasks with deadlines, sorted by soonest |
| Settings | `/settings` | SettingsPage | Placeholder with user info |

- New pages: `TasksPage.jsx`, `UpcomingPage.jsx`, `SettingsPage.jsx`
- All reuse `AppLayout`, `TaskCard`, `FilterBar` components
- Sidebar `NavLink` active state works per route

## 2. Mobile Navigation

- Hamburger menu button on mobile header
- Slide-in sidebar overlay on mobile
- Close on route change, overlay click, or Escape key

## 3. Framer Motion Animations

- Install `framer-motion` package
- Modal: fade + scale (AnimatePresence)
- Toast: slide from right, fade out on dismiss
- Page transitions: subtle fade between routes
- Task cards: stagger on list render
- Respect `prefers-reduced-motion` via Framer Motion's `useReducedMotion`

## 4. UI Polish

- Fix stat labels to English: "Selesai" → "Completed", "Hari Ini" → "Today"
- Ensure design system consistency
- Polish empty states

## 5. Deploy Prep

- Review `render.yaml` for correctness
- Verify `_redirects` for SPA fallback
- Ensure `build` script works
- Document required env vars
