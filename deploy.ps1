# Karyam.ai GCP Full Deployment Script
# Run this script to set up and deploy the unified application to Google Cloud Run with Cloud SQL

# =============================================================================
# CONFIGURATION
# =============================================================================
$PROJECT_ID = "karyam-ai-485904"
$REGION = "asia-east1"
$REPO_NAME = "karyam-repo"
$SERVICE_NAME = "karyam-app"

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
Write-Host "  Karyam.ai Unified GCP Deployment" -ForegroundColor Cyan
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
# STEP 3: Create Cloud SQL Instance (PostgreSQL)
# =============================================================================
Write-Host "[3/8] Creating Cloud SQL PostgreSQL instance..." -ForegroundColor Yellow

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
Write-Host "[4/8] Configuring Docker authentication..." -ForegroundColor Yellow

gcloud auth configure-docker "$REGION-docker.pkg.dev" --quiet

Write-Host "Docker configured successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 5: Build Unified Docker Image
# =============================================================================
Write-Host "[5/8] Building unified Docker image..." -ForegroundColor Yellow

$APP_IMAGE = "$REGION-docker.pkg.dev/$PROJECT_ID/$REPO_NAME/$SERVICE_NAME`:latest"

# Build the unified image from the root directory
docker build -t $APP_IMAGE .

Write-Host "Unified image built successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 6: Push Docker Image
# =============================================================================
Write-Host "[6/8] Pushing Docker image to Artifact Registry..." -ForegroundColor Yellow

docker push $APP_IMAGE

Write-Host "Image pushed successfully!" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 7: Deploy Unified Service to Cloud Run
# =============================================================================
Write-Host "[7/8] Deploying unified service to Cloud Run..." -ForegroundColor Yellow

# Get GROQ_API_KEY from environment if set
$GROQ_KEY = $env:GROQ_API_KEY
if (-not $GROQ_KEY) {
    Write-Host "Warning: GROQ_API_KEY not set in environment. Chatbot may not work." -ForegroundColor Yellow
    $GROQ_KEY = ""
}

# Database URL for Cloud Run using Cloud SQL Proxy
$DATABASE_URL = "postgresql+psycopg2://${DB_USER}:${DB_PASSWORD}@/${DB_NAME}?host=/cloudsql/${DB_CONNECTION_NAME}"

gcloud run deploy $SERVICE_NAME `
    --image=$APP_IMAGE `
    --region=$REGION `
    --platform=managed `
    --allow-unauthenticated `
    --memory=4Gi `
    --cpu=2 `
    --min-instances=0 `
    --max-instances=10 `
    --timeout=300 `
    --port=8080 `
    --add-cloudsql-instances=$DB_CONNECTION_NAME `
    --set-env-vars="SECRET_KEY=$(New-Guid),GOOGLE_CLIENT_ID=$GOOGLE_CLIENT_ID,GOOGLE_CLIENT_SECRET=$GOOGLE_CLIENT_SECRET,GROQ_API_KEY=$GROQ_KEY,CORS_ORIGINS=https://karyam.ai,https://app.karyam.ai,https://karyam-app-587121208045.asia-east1.run.app,MOCK_OAUTH_ENABLED=false,DATABASE_URL=$DATABASE_URL,FRONTEND_URL=https://karyam-app-587121208045.asia-east1.run.app/app" `
    --project=$PROJECT_ID

# Get the service URL
$SERVICE_URL = gcloud run services describe $SERVICE_NAME --region=$REGION --project=$PROJECT_ID --format="value(status.url)"
Write-Host "Service deployed at: $SERVICE_URL" -ForegroundColor Green
Write-Host ""

# =============================================================================
# STEP 8: Setup Domain Mappings
# =============================================================================
Write-Host "[8/8] Setting up domain mappings..." -ForegroundColor Yellow

Write-Host ""
Write-Host "To map custom domain, run the following command:" -ForegroundColor Cyan
Write-Host ""
Write-Host "# Map karyam.ai to the unified service:" -ForegroundColor White
Write-Host "gcloud run domain-mappings create --service=$SERVICE_NAME --domain=karyam.ai --region=$REGION --project=$PROJECT_ID" -ForegroundColor Gray
Write-Host ""

# =============================================================================
# SUMMARY
# =============================================================================
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Deployment Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Unified Service deployed:" -ForegroundColor White
Write-Host "  URL: $SERVICE_URL" -ForegroundColor Yellow
Write-Host ""
Write-Host "Service Routes:" -ForegroundColor White
Write-Host "  Landing Page: $SERVICE_URL/" -ForegroundColor Yellow
Write-Host "  Frontend App: $SERVICE_URL/app/*" -ForegroundColor Yellow
Write-Host "  Backend API:  $SERVICE_URL/api/*" -ForegroundColor Yellow
Write-Host "  Auth Routes:  $SERVICE_URL/auth/*" -ForegroundColor Yellow
Write-Host ""
Write-Host "Database:" -ForegroundColor White
Write-Host "  Instance:     $DB_INSTANCE_NAME" -ForegroundColor Yellow
Write-Host "  Database:     $DB_NAME" -ForegroundColor Yellow
Write-Host "  Connection:   $DB_CONNECTION_NAME" -ForegroundColor Yellow
Write-Host ""
Write-Host "Next steps:" -ForegroundColor White
Write-Host "  1. Update OAuth redirect URIs in GCP Console to include: $SERVICE_URL/auth/callback/google" -ForegroundColor Gray
Write-Host "  2. Add domain mapping (command shown above)" -ForegroundColor Gray
Write-Host "  3. Update DNS records with your domain registrar:" -ForegroundColor Gray
Write-Host "     - karyam.ai -> CNAME to ghs.googlehosted.com" -ForegroundColor Gray
Write-Host ""
