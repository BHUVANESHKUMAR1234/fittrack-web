# FitTrack Web

> React 18 + TypeScript frontend for FitTrack — workout logger, nutrition tracker, progress charts, streak badges, and AI workout plans.

[![CI](https://github.com/BHUVANESHKUMAR1234/fittrack-web/actions/workflows/ci.yml/badge.svg)](https://github.com/BHUVANESHKUMAR1234/fittrack-web/actions)
[![React](https://img.shields.io/badge/React-18-61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| State | Zustand (auth + UI) |
| Server state | TanStack React Query v5 |
| Forms | React Hook Form + Zod |
| HTTP | Axios (with JWT interceptors) |
| Charts | Recharts |
| Routing | React Router v6 |
| Unit tests | Vitest + React Testing Library |
| E2E tests | Playwright |
| Containerisation | Docker (multi-stage) + Nginx |
| CI/CD | GitHub Actions |

---

## Project Structure

```
src/
├── api/              # Axios API clients per domain
├── components/
│   ├── common/       # Button, Input, Card, Modal, Layout, Sidebar, Navbar
│   └── features/     # WorkoutCard, WorkoutForm, NutritionForm, Charts
├── hooks/            # useAuth, useWorkouts, useNutrition, useProgress
├── pages/            # Login, Register, Dashboard, Workouts, Nutrition, Progress, Profile
├── store/            # Zustand stores (auth, ui)
├── types/            # TypeScript interfaces
├── utils/            # cn, formatters, constants
└── styles/           # Global CSS + Tailwind config
```

---

## Getting Started

### Prerequisites
- Node.js 20+
- fittrack-api running on `http://localhost:8080`

### Run locally

```bash
git clone https://github.com/BHUVANESHKUMAR1234/fittrack-web.git
cd fittrack-web
npm install
cp .env.example .env
npm run dev
```

App runs at: `http://localhost:5173`

### Run with Docker

```bash
docker build -t fittrack-web .
docker run -p 80:80 fittrack-web
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run type-check` | TypeScript type check |
| `npm run test` | Unit tests (Vitest) |
| `npm run test:coverage` | Tests with coverage |
| `npm run e2e` | Playwright E2E tests |

---

## Pages

| Route | Description |
|---|---|
| `/login` | Sign in with email + password |
| `/register` | Create new account |
| `/dashboard` | Overview: stats, recent workouts, nutrition |
| `/workouts` | Log, view, edit, delete workouts |
| `/nutrition` | Daily nutrition log grouped by meal type |
| `/progress` | Charts: monthly activity, workout types, macros |
| `/profile` | Edit personal details and view account stats |

---

## Related Repositories

- [`fittrack-api`](https://github.com/BHUVANESHKUMAR1234/fittrack-api) — Spring Boot backend
- [`fittrack-infra`](https://github.com/BHUVANESHKUMAR1234/fittrack-infra) — Docker, Helm, K8s

---

## Author

**Bhuvanesh Kumar** — Full Stack Developer
