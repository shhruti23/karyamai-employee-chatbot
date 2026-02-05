---
description: Deploy Karyam.ai to Google Cloud Run
---

# GCP Cloud Run Deployment Workflow

This workflow deploys the Karyam.ai application (Landing Page + Backend + Frontend) as a **unified service** to Google Cloud Run.

## Prerequisites

1. **Google Cloud SDK** installed and configured
2. **Docker** installed and running
3. **Access** to GCP project `karyam-ai-485904`

## Configuration

| Setting | Value |
|---------|-------|
| Project ID | `karyam-ai-485904` |
| Region | `asia-east1` |
| Service Name | `karyam-app` |

## Service Routes

The unified service routes traffic as follows:
- `/` - Landing Page (static)
- `/app/*` - Frontend (Next.js)
- `/api/*` - Backend API (FastAPI)
- `/auth/*` - Authentication routes (FastAPI)

## Deployment Steps

### 1. Authenticate with GCP
```powershell
gcloud auth login
gcloud config set project karyam-ai-485904
```

### 2. Set GROQ API Key (Required for Chatbot)
```powershell
$env:GROQ_API_KEY = "your-groq-api-key-here"
```

// turbo
### 3. Run the Deployment Script
```powershell
.\deploy.ps1
```

### 4. Add Domain Mapping (After Deployment)
```powershell
gcloud run domain-mappings create --service=karyam-app --domain=karyam.ai --region=asia-east1 --project=karyam-ai-485904
```

### 5. Update OAuth Redirect URIs
After deployment, update the Google OAuth client in GCP Console:
- Add redirect URI: `https://karyam.ai/auth/callback/google`
- Add redirect URI: `https://[SERVICE_URL]/auth/callback/google`

## Cloud Build (CI/CD)

This project is configured to use Cloud Build for automatic deployments when code is pushed to the repository.

The `cloudbuild.yaml` file in the root directory:
1. Builds the unified Docker image
2. Pushes it to Artifact Registry in `asia-east1`
3. Deploys to Cloud Run as a single service

## DNS Configuration

Your manager should update DNS records for `karyam.ai`:

| Type | Host | Value |
|------|------|-------|
| A | @ | 216.239.32.21 |
| A | @ | 216.239.34.21 |
| A | @ | 216.239.36.21 |
| A | @ | 216.239.38.21 |
| CNAME | www | ghs.googlehosted.com |

## Troubleshooting

### Chatbot Not Working
- Check GROQ_API_KEY is set correctly in Cloud Run environment variables

### OAuth Login Failing
- Verify redirect URIs are updated in GCP Console
- Check CORS_ORIGINS includes your frontend domain

### Domain Not Working
- DNS propagation can take up to 48 hours
- Verify domain mapping is created in Cloud Run

### Container Failing to Start
- Check Cloud Run logs for errors
- Verify all three services (nginx, backend, frontend) are running
- Use `gcloud run logs read karyam-app --region=asia-east1` to view logs
