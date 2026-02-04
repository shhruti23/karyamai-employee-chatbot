# Karyam.ai GCP Deployment Script
# Run this script to set up and deploy the application to Google Cloud Run

# =============================================================================
# CONFIGURATION
# =============================================================================
$PROJECT_ID = "karyam-ai-485904"
$REGION = "asia-south1"
$REPO_NAME = "karyam-repo"
$BACKEND_SERVICE = "karyam-backend"
$LANDING_SERVICE = "karyam-landing"

# Secrets (replace these with actual values or use Secret Manager)
$GOOGLE_CLIENT_ID = "587121208045-g1tjvp6n46pl2pplon8t8hsqgkf0kjhb.apps.googleusercontent.com"
$GOOGLE_CLIENT_SECRET = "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"
# GROQ_API_KEY - set this from your environment

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Karyam.ai GCP Deployment Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# =============================================================================
# STEP 1: Enable Required APIs
# =============================================================================
Write-Host "[1/8] Enabling required GCP APIs..." -ForegroundColor Yellow

gcloud services enable cloudrun.googleapis.com --project=$PROJECT_ID
gcloud services enable cloudbuild.googleapis.com --project=$PROJECT_ID
gcloud services enable artifactregistry.googleapis.com --project=$PROJECT_ID
gcloud services enable sqladmin.googleapis.com --project=$PROJECT_ID
gcloud services enable secretmanager.googleapis.com --project=$PROJECT_ID
gcloud services enable compute.googleapis.com --project=$PROJECT_ID

Write-Host "APIs enabled successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 2: Create Artifact Registry Repository
# =============================================================================
Write-Host "[2/8] Creating Artifact Registry repository..." -ForegroundColor Yellow

gcloud artifacts repositories create $REPO_NAME `
    --repository-format=docker `
    --location=$REGION `
    --project=$PROJECT_ID `
    --description="Docker repository for Karyam.ai" 2>$null

if ($LASTEXITCODE -eq 0) {
    Write-Host "Repository created successfully!" -ForegroundColor Green
} else {
    Write-Host "Repository already exists or error occurred (continuing...)" -ForegroundColor Yellow
}
Write-Host ""

# =============================================================================
# STEP 3: Configure Docker for Artifact Registry
# =============================================================================
Write-Host "[3/8] Configuring Docker authentication..." -ForegroundColor Yellow

gcloud auth configure-docker "$REGION-docker.pkg.dev" --quiet

Write-Host "Docker configured successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 4: Build and Push Backend Image
# =============================================================================
Write-Host "[4/8] Building and pushing Backend Docker image..." -ForegroundColor Yellow

$BACKEND_IMAGE = "$REGION-docker.pkg.dev/$PROJECT_ID/$REPO_NAME/$BACKEND_SERVICE`:latest"

Push-Location backend
docker build -t $BACKEND_IMAGE .
docker push $BACKEND_IMAGE
Pop-Location

Write-Host "Backend image pushed successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 5: Build and Push Landing Page Image
# =============================================================================
Write-Host "[5/8] Building and pushing Landing Page Docker image..." -ForegroundColor Yellow

$LANDING_IMAGE = "$REGION-docker.pkg.dev/$PROJECT_ID/$REPO_NAME/$LANDING_SERVICE`:latest"

Push-Location landing
docker build -t $LANDING_IMAGE .
docker push $LANDING_IMAGE
Pop-Location

Write-Host "Landing page image pushed successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 6: Deploy Backend to Cloud Run
# =============================================================================
Write-Host "[6/8] Deploying Backend to Cloud Run..." -ForegroundColor Yellow

# Get GROQ_API_KEY from environment if set
$GROQ_KEY = $env:GROQ_API_KEY
if (-not $GROQ_KEY) {
    Write-Host "Warning: GROQ_API_KEY not set in environment. Chatbot may not work." -ForegroundColor Yellow
    $GROQ_KEY = ""
}

gcloud run deploy $BACKEND_SERVICE `
    --image=$BACKEND_IMAGE `
    --region=$REGION `
    --platform=managed `
    --allow-unauthenticated `
    --memory=2Gi `
    --cpu=1 `
    --min-instances=0 `
    --max-instances=10 `
    --timeout=300 `
    --set-env-vars="SECRET_KEY=$(New-Guid),GOOGLE_CLIENT_ID=$GOOGLE_CLIENT_ID,GOOGLE_CLIENT_SECRET=$GOOGLE_CLIENT_SECRET,GROQ_API_KEY=$GROQ_KEY,CORS_ORIGINS=https://karyam.ai,MOCK_OAUTH_ENABLED=false" `
    --project=$PROJECT_ID

# Get the backend URL
$BACKEND_URL = gcloud run services describe $BACKEND_SERVICE --region=$REGION --project=$PROJECT_ID --format="value(status.url)"
Write-Host "Backend deployed at: $BACKEND_URL" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 7: Deploy Landing Page to Cloud Run
# =============================================================================
Write-Host "[7/8] Deploying Landing Page to Cloud Run..." -ForegroundColor Yellow

gcloud run deploy $LANDING_SERVICE `
    --image=$LANDING_IMAGE `
    --region=$REGION `
    --platform=managed `
    --allow-unauthenticated `
    --memory=256Mi `
    --cpu=1 `
    --min-instances=0 `
    --max-instances=10 `
    --project=$PROJECT_ID

# Get the landing page URL
$LANDING_URL = gcloud run services describe $LANDING_SERVICE --region=$REGION --project=$PROJECT_ID --format="value(status.url)"
Write-Host "Landing page deployed at: $LANDING_URL" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 8: Add Domain Mapping
# =============================================================================
Write-Host "[8/8] Setting up domain mapping for karyam.ai..." -ForegroundColor Yellow

Write-Host ""
Write-Host "To map karyam.ai to the landing page, run:" -ForegroundColor Cyan
Write-Host "gcloud run domain-mappings create --service=$LANDING_SERVICE --domain=karyam.ai --region=$REGION --project=$PROJECT_ID" -ForegroundColor White
Write-Host ""

# =============================================================================
# SUMMARY
# =============================================================================
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Deployment Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Services deployed:" -ForegroundColor White
Write-Host "  Landing Page: $LANDING_URL" -ForegroundColor Yellow
Write-Host "  Backend API:  $BACKEND_URL" -ForegroundColor Yellow
Write-Host ""
Write-Host "Next steps:" -ForegroundColor White
Write-Host "  1. Update OAuth redirect URIs in GCP Console to include: $BACKEND_URL/auth/callback/google" -ForegroundColor Gray
Write-Host "  2. Add domain mapping for karyam.ai (command shown above)" -ForegroundColor Gray
Write-Host "  3. Update DNS records (already provided to your manager)" -ForegroundColor Gray
Write-Host ""
