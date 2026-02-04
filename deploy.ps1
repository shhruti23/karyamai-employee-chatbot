# Karyam.ai GCP Full Deployment Script
# Run this script to set up and deploy the complete application to Google Cloud Run with Cloud SQL

# =============================================================================
# CONFIGURATION
# =============================================================================
$PROJECT_ID = "karyam-ai-485904"
$REGION = "asia-south1"
$REPO_NAME = "karyam-repo"
$BACKEND_SERVICE = "karyam-backend"
$FRONTEND_SERVICE = "karyam-frontend"
$LANDING_SERVICE = "karyam-landing"

# Database Configuration
$DB_INSTANCE_NAME = "karyam-db"
$DB_NAME = "karyamai"
$DB_USER = "karyam_user"
$DB_PASSWORD = "KaryamAI2024!Secure" # Change this to a secure password

# Secrets (replace these with actual values or use Secret Manager)
$GOOGLE_CLIENT_ID = "587121208045-g1tjvp6n46pl2pplon8t8hsqgkf0kjhb.apps.googleusercontent.com"
$GOOGLE_CLIENT_SECRET = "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"
# GROQ_API_KEY - set this from your environment

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Karyam.ai Full GCP Deployment Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# =============================================================================
# STEP 1: Enable Required APIs
# =============================================================================
Write-Host "[1/11] Enabling required GCP APIs..." -ForegroundColor Yellow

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
Write-Host "[2/11] Creating Artifact Registry repository..." -ForegroundColor Yellow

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
# STEP 3: Create Cloud SQL Instance (PostgreSQL)
# =============================================================================
Write-Host "[3/11] Creating Cloud SQL PostgreSQL instance..." -ForegroundColor Yellow

# Check if instance already exists
$existingInstance = gcloud sql instances describe $DB_INSTANCE_NAME --project=$PROJECT_ID 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Creating new Cloud SQL instance (this may take 5-10 minutes)..." -ForegroundColor Cyan
    
    gcloud sql instances create $DB_INSTANCE_NAME `
        --database-version=POSTGRES_15 `
        --tier=db-f1-micro `
        --region=$REGION `
        --root-password=$DB_PASSWORD `
        --storage-type=SSD `
        --storage-size=10GB `
        --project=$PROJECT_ID `
        --availability-type=zonal
    
    Write-Host "Cloud SQL instance created!" -ForegroundColor Green
} else {
    Write-Host "Cloud SQL instance already exists (continuing...)" -ForegroundColor Yellow
}

# Create the database
Write-Host "Creating database '$DB_NAME'..." -ForegroundColor Cyan
gcloud sql databases create $DB_NAME --instance=$DB_INSTANCE_NAME --project=$PROJECT_ID 2>$null

# Create the user
Write-Host "Creating database user '$DB_USER'..." -ForegroundColor Cyan
gcloud sql users create $DB_USER `
    --instance=$DB_INSTANCE_NAME `
    --password=$DB_PASSWORD `
    --project=$PROJECT_ID 2>$null

# Get the connection name
$DB_CONNECTION_NAME = gcloud sql instances describe $DB_INSTANCE_NAME --project=$PROJECT_ID --format="value(connectionName)"
Write-Host "Database connection name: $DB_CONNECTION_NAME" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 4: Configure Docker for Artifact Registry
# =============================================================================
Write-Host "[4/11] Configuring Docker authentication..." -ForegroundColor Yellow

gcloud auth configure-docker "$REGION-docker.pkg.dev" --quiet

Write-Host "Docker configured successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 5: Build and Push Backend Image
# =============================================================================
Write-Host "[5/11] Building and pushing Backend Docker image..." -ForegroundColor Yellow

$BACKEND_IMAGE = "$REGION-docker.pkg.dev/$PROJECT_ID/$REPO_NAME/$BACKEND_SERVICE`:latest"

Push-Location backend
docker build -t $BACKEND_IMAGE .
docker push $BACKEND_IMAGE
Pop-Location

Write-Host "Backend image pushed successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 6: Build and Push Landing Page Image
# =============================================================================
Write-Host "[6/11] Building and pushing Landing Page Docker image..." -ForegroundColor Yellow

$LANDING_IMAGE = "$REGION-docker.pkg.dev/$PROJECT_ID/$REPO_NAME/$LANDING_SERVICE`:latest"

Push-Location landing
# First, reinstall dependencies with updated package.json
Write-Host "Reinstalling landing page dependencies with updated packages..." -ForegroundColor Cyan
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue
docker build -t $LANDING_IMAGE .
docker push $LANDING_IMAGE
Pop-Location

Write-Host "Landing page image pushed successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 7: Build and Push Frontend Image
# =============================================================================
Write-Host "[7/11] Building and pushing Frontend Docker image..." -ForegroundColor Yellow

$FRONTEND_IMAGE = "$REGION-docker.pkg.dev/$PROJECT_ID/$REPO_NAME/$FRONTEND_SERVICE`:latest"

Push-Location frontend

# Build with the backend URL as build arg
docker build `
    --build-arg NEXT_PUBLIC_API_URL="https://$BACKEND_SERVICE-$(gcloud projects describe $PROJECT_ID --format='value(projectNumber)').asia-south1.run.app" `
    -t $FRONTEND_IMAGE .
docker push $FRONTEND_IMAGE
Pop-Location

Write-Host "Frontend image pushed successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 8: Deploy Backend to Cloud Run
# =============================================================================
Write-Host "[8/11] Deploying Backend to Cloud Run..." -ForegroundColor Yellow

# Get GROQ_API_KEY from environment if set
$GROQ_KEY = $env:GROQ_API_KEY
if (-not $GROQ_KEY) {
    Write-Host "Warning: GROQ_API_KEY not set in environment. Chatbot may not work." -ForegroundColor Yellow
    $GROQ_KEY = ""
}

# Database URL for Cloud Run using Cloud SQL Proxy
$DATABASE_URL = "postgresql+psycopg2://${DB_USER}:${DB_PASSWORD}@/${DB_NAME}?host=/cloudsql/${DB_CONNECTION_NAME}"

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
    --add-cloudsql-instances=$DB_CONNECTION_NAME `
    --set-env-vars="SECRET_KEY=$(New-Guid),GOOGLE_CLIENT_ID=$GOOGLE_CLIENT_ID,GOOGLE_CLIENT_SECRET=$GOOGLE_CLIENT_SECRET,GROQ_API_KEY=$GROQ_KEY,CORS_ORIGINS=https://karyam.ai,https://app.karyam.ai,MOCK_OAUTH_ENABLED=false,DATABASE_URL=$DATABASE_URL" `
    --project=$PROJECT_ID

# Get the backend URL
$BACKEND_URL = gcloud run services describe $BACKEND_SERVICE --region=$REGION --project=$PROJECT_ID --format="value(status.url)"
Write-Host "Backend deployed at: $BACKEND_URL" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 9: Deploy Landing Page to Cloud Run
# =============================================================================
Write-Host "[9/11] Deploying Landing Page to Cloud Run..." -ForegroundColor Yellow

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
# STEP 10: Deploy Frontend to Cloud Run
# =============================================================================
Write-Host "[10/11] Deploying Frontend to Cloud Run..." -ForegroundColor Yellow

gcloud run deploy $FRONTEND_SERVICE `
    --image=$FRONTEND_IMAGE `
    --region=$REGION `
    --platform=managed `
    --allow-unauthenticated `
    --memory=512Mi `
    --cpu=1 `
    --min-instances=0 `
    --max-instances=10 `
    --set-env-vars="NEXT_PUBLIC_API_URL=$BACKEND_URL" `
    --project=$PROJECT_ID

# Get the frontend URL
$FRONTEND_URL = gcloud run services describe $FRONTEND_SERVICE --region=$REGION --project=$PROJECT_ID --format="value(status.url)"
Write-Host "Frontend deployed at: $FRONTEND_URL" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 11: Setup Domain Mappings
# =============================================================================
Write-Host "[11/11] Setting up domain mappings..." -ForegroundColor Yellow

Write-Host ""
Write-Host "To map custom domains, run the following commands:" -ForegroundColor Cyan
Write-Host ""
Write-Host "# Map karyam.ai to landing page:" -ForegroundColor White
Write-Host "gcloud run domain-mappings create --service=$LANDING_SERVICE --domain=karyam.ai --region=$REGION --project=$PROJECT_ID" -ForegroundColor Gray
Write-Host ""
Write-Host "# Map app.karyam.ai to frontend:" -ForegroundColor White
Write-Host "gcloud run domain-mappings create --service=$FRONTEND_SERVICE --domain=app.karyam.ai --region=$REGION --project=$PROJECT_ID" -ForegroundColor Gray
Write-Host ""
Write-Host "# Map api.karyam.ai to backend:" -ForegroundColor White
Write-Host "gcloud run domain-mappings create --service=$BACKEND_SERVICE --domain=api.karyam.ai --region=$REGION --project=$PROJECT_ID" -ForegroundColor Gray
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
Write-Host "  Frontend App: $FRONTEND_URL" -ForegroundColor Yellow
Write-Host "  Backend API:  $BACKEND_URL" -ForegroundColor Yellow
Write-Host ""
Write-Host "Database:" -ForegroundColor White
Write-Host "  Instance:     $DB_INSTANCE_NAME" -ForegroundColor Yellow
Write-Host "  Database:     $DB_NAME" -ForegroundColor Yellow
Write-Host "  Connection:   $DB_CONNECTION_NAME" -ForegroundColor Yellow
Write-Host ""
Write-Host "Next steps:" -ForegroundColor White
Write-Host "  1. Update OAuth redirect URIs in GCP Console to include: $BACKEND_URL/auth/callback/google" -ForegroundColor Gray
Write-Host "  2. Add domain mappings (commands shown above)" -ForegroundColor Gray
Write-Host "  3. Update DNS records with your domain registrar:" -ForegroundColor Gray
Write-Host "     - karyam.ai       -> CNAME to ghs.googlehosted.com" -ForegroundColor Gray
Write-Host "     - app.karyam.ai   -> CNAME to ghs.googlehosted.com" -ForegroundColor Gray
Write-Host "     - api.karyam.ai   -> CNAME to ghs.googlehosted.com" -ForegroundColor Gray
Write-Host ""

