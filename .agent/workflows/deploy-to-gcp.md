---
description: Deploy Karyam.ai to Google Cloud Run
---

# GCP Cloud Run Deployment Workflow

This workflow deploys the Karyam.ai application (Landing Page + Backend) to Google Cloud Run.

## Prerequisites

1. **Google Cloud SDK** installed and configured
2. **Docker** installed and running
3. **Access** to GCP project `karyam-ai-485904`

## Configuration

| Setting | Value |
|---------|-------|
| Project ID | `karyam-ai-485904` |
| Region | `asia-south1` |
| Backend Service | `karyam-backend` |
| Landing Service | `karyam-landing` |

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
gcloud run domain-mappings create --service=karyam-landing --domain=karyam.ai --region=asia-south1 --project=karyam-ai-485904
```

### 5. Update OAuth Redirect URIs
After deployment, update the Google OAuth client in GCP Console:
- Add redirect URI: `https://[BACKEND_URL]/auth/callback/google`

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
