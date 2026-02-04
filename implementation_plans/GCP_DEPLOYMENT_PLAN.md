# GCP Deployment Requirements & Plan for Karyam.ai

## 1. Cloud Architecture Overview

The application will be deployed as a microservices architecture on **Google Cloud Platform (GCP)** using **Cloud Run** for compute, **Cloud SQL** for the database, and **Cloud Storage** for files.

### Services Components
1.  **Landing Page Service**: Vite/React static site served via Nginx (karyam.ai)
2.  **Frontend Service**: Next.js application with SSR (app.karyam.ai)
3.  **Backend Service**: FastAPI application with Python (api.karyam.ai)
4.  **Database**: Managed PostgreSQL 15 (Cloud SQL)
5.  **Object Storage**: Google Cloud Storage (for uploads)
6.  **External AI**: Groq API (External)
7.  **Identity**: Google & Microsoft OAuth

---

## 2. GCP Services Required

You must enable the following APIs in your GCP Project:

*   **Cloud Run API**: To run the containers
*   **Cloud SQL Admin API**: To manage the database
*   **Artifact Registry API**: To store Docker images
*   **Secret Manager API** (Optional but recommended): For storing API keys and secrets
*   **Cloud Build API**: For CI/CD pipelines
*   **Compute Engine API**: Required by Cloud SQL proxy

### Resource Sizing Estimates
*   **Backend (Cloud Run)**: CPU: 1 vCPU, Memory: 2GB (needed for FAISS/SentenceTransformers in memory)
*   **Frontend (Cloud Run)**: CPU: 1 vCPU, Memory: 512MB
*   **Landing (Cloud Run)**: CPU: 1 vCPU, Memory: 256MB
*   **Cloud SQL**: PostgreSQL 15, db-f1-micro (for testing) or db-custom-1-3840 (production)

---

## 3. Deployment Files Created

### A. Dockerfiles

1.  **Backend Dockerfile** (`backend/Dockerfile`):
    - Base: python:3.10-slim
    - Installs system dependencies (gcc, libpq-dev)
    - Runs uvicorn server on port 8080

2.  **Frontend Dockerfile** (`frontend/Dockerfile`):
    - Base: node:18-alpine (multi-stage)
    - Builds Next.js in standalone mode
    - Runs node server.js on port 8080

3.  **Landing Dockerfile** (`landing/Dockerfile`):
    - Base: node:18-alpine + nginx:alpine (multi-stage)
    - Builds Vite app
    - Serves static files via Nginx on port 8080

### B. Cloud Build Configuration (`cloudbuild.yaml`)

Defines the CI/CD pipeline with steps:
1. Build all three Docker images in parallel
2. Push all images to Artifact Registry
3. Deploy all three services to Cloud Run

### C. Deployment Script (`deploy.ps1`)

PowerShell script that:
1. Enables required GCP APIs
2. Creates Artifact Registry repository
3. **Creates Cloud SQL PostgreSQL instance**
4. Creates database and user
5. Builds and pushes all Docker images
6. Deploys services with database connection
7. Provides domain mapping commands

---

## 4. Environment Variables Configuration

**Backend (Cloud Run):**
```bash
DATABASE_URL=postgresql+psycopg2://<user>:<pass>@/<db_name>?host=/cloudsql/<connection_name>
SECRET_KEY=generated_secure_string
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GROQ_API_KEY=...
CORS_ORIGINS=https://karyam.ai,https://app.karyam.ai
```

**Frontend (Cloud Run / Build-time):**
```bash
NEXT_PUBLIC_API_URL=https://api.karyam.ai
```

---

## 5. Domain Mapping

| Domain | Service | Purpose |
|--------|---------|---------|
| karyam.ai | karyam-landing | Marketing landing page |
| app.karyam.ai | karyam-frontend | Main application |
| api.karyam.ai | karyam-backend | API endpoint |

**DNS Configuration (set with your domain registrar):**
```
karyam.ai       CNAME -> ghs.googlehosted.com
app.karyam.ai   CNAME -> ghs.googlehosted.com
api.karyam.ai   CNAME -> ghs.googlehosted.com
```

---

## 6. Deployment Options

### Option A: Manual Deployment (deploy.ps1)
Run the PowerShell script locally:
```powershell
.\deploy.ps1
```

### Option B: CI/CD via Cloud Build
Push to GitHub and Cloud Build trigger will:
1. Automatically build all services
2. Push images to Artifact Registry
3. Deploy to Cloud Run

---

## 7. Post-Deployment Checklist

- [ ] Update OAuth redirect URIs in GCP Console
- [ ] Configure domain mappings in Cloud Run
- [ ] Update DNS records with registrar
- [ ] Verify database connectivity
- [ ] Test all authentication flows
- [ ] Verify CORS settings
- [ ] Test chatbot functionality (GROQ_API_KEY)

