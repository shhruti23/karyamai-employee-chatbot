# Karyam.ai Architecture

This document describes the high-level architecture of the Karyam.ai platform.

---

## System Overview

Karyam.ai is deployed as a **single Docker container** to Google Cloud Run. Inside the container, **Supervisor** manages three processes:

1. **Nginx** (port 8080) — Reverse proxy and static file server
2. **FastAPI Backend** (port 8000) — Python API server
3. **Next.js Frontend** (port 3000) — React dashboard

```
┌─────────────────────────────────────────────────────────┐
│                   Cloud Run Container                    │
│                                                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Supervisor (PID 1)                   │   │
│  │                                                   │   │
│  │  ┌─────────┐  ┌──────────┐  ┌────────────────┐  │   │
│  │  │  Nginx  │  │ Uvicorn  │  │   Node.js      │  │   │
│  │  │ :8080   │  │ :8000    │  │   :3000        │  │   │
│  │  │         │  │ (FastAPI)│  │   (Next.js)    │  │   │
│  │  └────┬────┘  └──────────┘  └────────────────┘  │   │
│  │       │                                          │   │
│  │       ├── /           → Static landing page      │   │
│  │       ├── /app/*      → Proxy to Next.js (:3000) │   │
│  │       ├── /api/*      → Proxy to FastAPI (:8000) │   │
│  │       ├── /auth/*     → Proxy to FastAPI (:8000) │   │
│  │       ├── /static/*   → Proxy to FastAPI (:8000) │   │
│  │       └── /health     → Direct 200 OK response   │   │
│  └──────────────────────────────────────────────────┘   │
│                                                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │           Cloud SQL (PostgreSQL)                  │   │
│  │           via Unix socket proxy                   │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

---

## Docker Build (Multi-Stage)

The `Dockerfile` uses four stages:

| Stage             | Base Image          | Purpose                              |
| :---------------- | :------------------ | :----------------------------------- |
| `landing-builder` | `node:18-slim`      | Build landing page (Vite → static)   |
| `frontend-builder`| `node:22-slim`      | Build Next.js (standalone output)    |
| `backend-builder` | `python:3.10-slim`  | Install Python dependencies          |
| `production`      | `python:3.10-slim`  | Final runtime with all artifacts     |

The production image includes: Nginx, Node.js, Python, Supervisor.

---

## Backend Architecture

```
backend/
├── main.py               # FastAPI app entry point
├── config.py             # Environment variables and settings
├── database.py           # SQLModel engine and session
├── auth.py               # JWT token creation/verification
├── oauth.py              # Google OAuth client registration
├── create_db_and_seed.py # Database seeding on startup
├── mock_data.py          # Seed data for demo
├── models/               # SQLModel database models
│   ├── auth.py           #   User model
│   ├── employee.py       #   Employee, PerformanceReview, Candidate, etc.
│   ├── finance.py        #   GLAccount, Invoice, Payroll, Budget, etc.
│   ├── workstream.py     #   Project, Sprint, Task, Epic
│   ├── calendar.py       #   CalendarEvent
│   └── notification.py   #   Notification
├── routes/               # API route handlers
│   ├── auth_routes.py    #   Login, OAuth, password reset
│   ├── employee_routes.py
│   ├── hr_routes.py
│   ├── finance_routes.py
│   ├── workstream_routes.py
│   ├── admin_routes.py   #   User management (admin only)
│   └── ...
├── services/             # Business logic
│   ├── email_service.py  #   SMTP email sending
│   └── ...
├── schemas.py            # Pydantic request/response schemas
└── requirements.txt      # Python dependencies
```

### Authentication Flow

1. **Password Login**: User enters a password code (e.g., `AM1`). Backend looks up the user by password and returns a JWT token.
2. **Google OAuth**: Frontend redirects to `/auth/login/google` → Google consent → callback at `/auth/callback/google` → Backend creates/finds user → redirects to frontend with JWT token in URL.
3. **JWT Validation**: All authenticated API requests include `Authorization: Bearer <token>`. The `get_current_user` dependency validates the token and retrieves the user.

### Role-Based Access Control (RBAC)

| Role       | Access Level                                    |
| :--------- | :---------------------------------------------- |
| `admin`    | Full system access, user management             |
| `manager`  | Department dashboard, approvals, team management|
| `employee` | Personal dashboard, task management, requests   |

---

## Frontend Architecture

```
frontend/src/
├── app/                  # Next.js App Router pages
│   ├── login/            #   Login page
│   ├── admin/            #   Admin dashboard
│   ├── hr/               #   HR dashboard + employee view
│   ├── finance/          #   Finance manager dashboard
│   ├── accounts/         #   Accounts employee dashboard
│   ├── sales/            #   Sales dashboard
│   └── ...
├── components/           # Reusable UI components
│   ├── Sidebar.tsx       #   Navigation sidebar
│   ├── LoadingScreen.tsx #   Full-screen loader
│   ├── InterestModal.tsx #   Sign-up interest form
│   └── ...
├── contexts/
│   └── AuthContext.tsx   # Authentication state management
├── lib/
│   └── api.ts            # API client with all endpoint functions
└── public/
    └── logo.png          # App logo
```

### Key Frontend Config

- **Production**: `basePath: '/app'` and `assetPrefix: '/app'` (set in `next.config.mjs`)
- **Local Dev**: No base path — runs from root `/`
- **API URL**: `NEXT_PUBLIC_API_URL` defaults to `http://127.0.0.1:8000` locally, and `/api` in production

---

## Landing Page

Built with **React + Vite**. Located in `landing/`. Compiles to static HTML/JS/CSS and is served directly by Nginx from `/var/www/landing/`.

---

## Database

- **Local Development**: SQLite (`backend/database.db`) — zero config
- **Production**: PostgreSQL via Cloud SQL (connected through Unix socket proxy)
- **Seeding**: `create_db_and_seed.py` runs on app startup and seeds demo data if the database is empty
- **Migrations**: Alembic (located in `backend/alembic/`)

---

## CI/CD Pipeline

```
Push to main → Cloud Build Trigger
    ├── Step 1: docker build (multi-stage)
    ├── Step 2: docker push to Artifact Registry
    └── Step 3: gcloud run deploy
```

Configuration: `cloudbuild.yaml`

Environment variables are set directly in the Cloud Run deployment command (not baked into the Docker image).

---

## Security

- **JWT Tokens**: HS256 signed, 24-hour expiry, 60-second clock skew leeway
- **OAuth**: Google OpenID Connect via Authlib
- **Passwords**: Stored as uppercase plaintext codes (demo system — not for production-grade auth)
- **CORS**: Configured per-environment via `CORS_ORIGINS`
- **Session Middleware**: Required for OAuth state management
- **Secrets**: All credentials passed via environment variables, never committed to git
