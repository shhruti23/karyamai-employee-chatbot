# Karyam.ai - AI-Powered Corporate OS

Karyam.ai is a comprehensive corporate dashboard and operating system that unifies HR, Finance, and Workstream management into one platform. It replaces fragmented tools (Jira, Slack, HRIS) with an integrated, AI-first solution.

**Live Site**: [https://karyam.ai](https://karyam.ai)

---

## Project Structure

```
karyamai/
├── backend/          # FastAPI Python backend (API + Auth + Database)
├── frontend/         # Next.js 14 app (Dashboard UI)
├── landing/          # Marketing landing page (React + Vite)
├── docs/             # Architecture and contributing guides
├── Dockerfile        # Multi-stage unified Docker image
├── nginx.conf        # Reverse proxy routing for all services
├── supervisord.conf  # Process manager (nginx + backend + frontend)
├── cloudbuild.yaml   # Google Cloud Build CI/CD config
└── deploy.ps1        # Manual deployment script (Windows)
```

---

## Tech Stack

| Layer        | Technology                                  |
| :----------- | :------------------------------------------ |
| Frontend     | Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion |
| Backend      | FastAPI, Python 3.10+, SQLModel, Pydantic   |
| Database     | PostgreSQL (Production), SQLite (Local Dev) |
| Auth         | Google OAuth 2.0 + JWT tokens               |
| Email        | SMTP via `fastapi-mail`                     |
| AI/Chatbot   | Groq LLM API                               |
| Infra        | Docker, Nginx, Supervisor, Google Cloud Run |
| CI/CD        | Google Cloud Build (auto-deploy on push)    |

---

## Features

### HR Management
- Employee directory and profile management
- Recruitment pipeline (applicant tracking + interview scheduling)
- Attendance and leave management with regularization workflows
- Performance reviews and goal tracking
- Onboarding checklists

### Finance & Accounts
- General Ledger (chart of accounts, journal entries)
- Accounts Payable / Receivable (invoices, payments)
- Payroll processing with tax calculations
- Expense claim submission and approval workflows
- Budget management

### Workstream
- Project management with Kanban boards and sprints (Jira-style)
- Task tracking with assignees, priorities, and labels
- Time tracking integrated with tasks

### Corporate
- Team directory with organizational chart
- Unified calendar (events, holidays)
- AI-powered Karya Assistant chatbot

---

## Architecture

The app is deployed as a **single Docker container** running three services behind Nginx:

```
Internet → Cloud Run (port 8080) → Nginx
                                    ├── /           → Landing Page (static HTML from Vite build)
                                    ├── /app/*      → Next.js Frontend (port 3000)
                                    ├── /api/*      → FastAPI Backend  (port 8000)
                                    └── /auth/*     → FastAPI Backend  (port 8000)
```

- **Nginx** listens on port 8080 and routes traffic
- **Supervisor** manages all three processes (nginx, backend, frontend)
- **Database** connects to Cloud SQL (PostgreSQL) via Unix socket

For detailed architecture, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Getting Started (Local Development)

### Prerequisites

- **Node.js** v18+ (v22 recommended for frontend)
- **Python** 3.10+
- **PostgreSQL** (optional — SQLite is used by default locally)

### 1. Clone the Repository

```bash
git clone https://github.com/DeepsoftAI-Tech/karyamai.git
cd karyamai
```

### 2. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file (copy the template)
cp .env.production.template .env
# Edit .env with your local settings (DATABASE_URL, OAuth keys, etc.)

# Seed the database
python create_db_and_seed.py

# Start the backend server
uvicorn main:app --reload --port 8000
```

Backend API docs available at: `http://localhost:8000/docs`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:3000`

### 4. Landing Page (Optional)

```bash
cd landing
npm install
npm run dev
```

Landing page runs at: `http://localhost:5173`

---

## Demo Login Credentials

These password codes work for both local and production:

| Role              | Password Code | Department |
| :---------------- | :------------ | :--------- |
| IT Admin          | `ABC123`      | Admin      |
| Accounts Manager  | `AM1`         | Accounts   |
| Accounts Employee | `AE1`         | Accounts   |
| HR Manager        | `HRM1`        | HR         |
| HR Employee       | `HRE1`        | HR         |
| Sales Manager     | `SALES1`      | Sales      |

**Google OAuth** is also supported. The following `@deepsoftai.com` accounts are mapped to specific roles:
- `accounts@deepsoftai.com` → Accounts Manager
- `hr@deepsoftai.com` → HR Manager
- `employee@deepsoftai.com` → Accounts Employee

---

## Deployment

### Automatic (CI/CD)

Push to the `main` branch triggers Google Cloud Build automatically:

1. Builds a unified Docker image (landing + frontend + backend)
2. Pushes to Artifact Registry (`asia-east1`)
3. Deploys to Cloud Run as `karyam-app`

Configuration is in `cloudbuild.yaml`.

### Manual Deployment

```powershell
# Authenticate with GCP
gcloud auth login
gcloud config set project karyam-ai-485904

# Run the deployment script
.\deploy.ps1
```

### GCP Configuration

| Setting        | Value                           |
| :------------- | :------------------------------ |
| Project ID     | `karyam-ai-485904`              |
| Region         | `asia-east1`                    |
| Service Name   | `karyam-app`                    |
| Cloud SQL      | `karyam-ai-485904:asia-east1:karyam-db` |
| Domain         | `karyam.ai`                     |

### DNS Records

| Type  | Host | Value                |
| :---- | :--- | :------------------- |
| A     | @    | 216.239.32.21        |
| A     | @    | 216.239.34.21        |
| A     | @    | 216.239.36.21        |
| A     | @    | 216.239.38.21        |
| CNAME | www  | ghs.googlehosted.com |

---

## Environment Variables

### Backend (set via Cloud Run or `.env`)

| Variable              | Description                        | Example                           |
| :-------------------- | :--------------------------------- | :-------------------------------- |
| `SECRET_KEY`          | JWT signing key                    | `your-secret-key`                 |
| `DATABASE_URL`        | PostgreSQL connection string       | `postgresql+psycopg2://...`       |
| `GOOGLE_CLIENT_ID`    | Google OAuth client ID             | `587121...`                       |
| `GOOGLE_CLIENT_SECRET`| Google OAuth client secret         | `GOCSPX-...`                      |
| `MOCK_OAUTH_ENABLED`  | Enable mock OAuth for local dev    | `true` / `false`                  |
| `FRONTEND_URL`        | Frontend redirect URL after OAuth  | `https://karyam.ai/app`           |
| `CORS_ORIGINS`        | Allowed CORS origins (comma-sep)   | `https://karyam.ai,...`           |
| `GROQ_API_KEY`        | Groq LLM API key for chatbot       | `gsk_...`                         |
| `MAIL_USERNAME`       | SMTP email username                | `contact@deepsoftofai.com`        |
| `MAIL_PASSWORD`       | SMTP email app password            | `xxxx xxxx xxxx xxxx`             |
| `MAIL_FROM`           | Sender email address               | `contact@deepsoftofai.com`        |
| `MAIL_PORT`           | SMTP port                          | `587`                             |
| `MAIL_SERVER`         | SMTP server                        | `smtp.gmail.com`                  |

### Frontend

| Variable              | Description                        | Example                           |
| :-------------------- | :--------------------------------- | :-------------------------------- |
| `NEXT_PUBLIC_API_URL`  | Backend API URL                   | `/api` (production) / `http://localhost:8000` (local) |

---

## Troubleshooting

### Login Not Working (Production)
- Check if the backend is responding: `https://karyam.ai/api/health`
- If 502 error: Check Cloud Run logs with `gcloud run logs read karyam-app --region=asia-east1`
- Verify `FRONTEND_URL` is set to `https://karyam.ai/app` (not localhost)
- Ensure `MOCK_OAUTH_ENABLED=false` in production

### OAuth Login Redirecting to Localhost
- Update `FRONTEND_URL` in `cloudbuild.yaml` to `https://karyam.ai/app`
- Verify Google OAuth redirect URIs include `https://karyam.ai/auth/callback/google`

### Container Failing to Start
- Check all three services are healthy (nginx, backend, frontend)
- View logs: `gcloud run logs read karyam-app --region=asia-east1`
- Common cause: database connection failure or missing env vars

### Chatbot Not Responding
- Verify `GROQ_API_KEY` is set in Cloud Run environment variables

---

## License

Proprietary Software — Karyam.ai © 2026. All rights reserved.
