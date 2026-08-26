"""
Karyam.ai Backend API
FastAPI application with all routes for the corporate dashboard
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from contextlib import asynccontextmanager

from config import CORS_ORIGINS
from routes.auth_routes import router as auth_router
from routes.employee_routes import router as employee_router
from routes.employee_chat_routes import router as employee_chat_router
from routes.hr_routes import router as hr_router
from routes.finance_routes import router as finance_router
from routes.workstream_routes import router as workstream_router
from routes.calendar_routes import router as calendar_router
from routes.notification_routes import router as notification_router
from routes.interview_routes import router as interview_router
from routes.document_routes import router as document_router
from routes.leave_routes import router as leave_router
from routes.learning_routes import router as learning_router
from routes.landing_routes import router as landing_router
from routes.attendance_routes import router as attendance_router
from fastapi.staticfiles import StaticFiles
import os
from database import create_db_and_tables



import anyio
import threading

def _run_seeding_in_background():
    """Run database seeding in a separate thread so the app can accept requests immediately."""
    try:
        from create_db_and_seed import seed_data
        print("INFO: Background seeding started...", flush=True)
        seed_data()
        print("INFO: Background seeding completed successfully.", flush=True)
    except Exception as e:
        print(f"ERROR: Background seeding failed: {e}", flush=True)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup actions
    try:
        from database import engine, create_db_and_tables
        print(f"INFO: Application starting up. Database: {engine}", flush=True)
        
        # Create tables synchronously (fast, ~1 second) so the schema is ready
        create_db_and_tables()
        print("INFO: Database tables created/verified.", flush=True)
        
        # Run data seeding in a background thread (non-blocking)
        # The app will start accepting requests immediately while seeding continues
        seed_thread = threading.Thread(target=_run_seeding_in_background, daemon=True)
        seed_thread.start()
        print("INFO: Seeding started in background thread. App is now accepting requests.", flush=True)
    except Exception as e:
        print(f"CRITICAL ERROR during startup: {e}", flush=True)
    yield
    # Shutdown actions (if any)

# Create FastAPI app
app = FastAPI(
    title="Karyam.ai API",
    description="Backend API for Karyam.ai Corporate Dashboard",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

@app.middleware("http")
async def log_requests(request, call_next):
    # Log to file
    try:
        with open("debug.log", "a") as f:
            f.write(f"REQ: {request.method} {request.url}\n")
            f.write(f"HDR: Auth={request.headers.get('authorization')}\n")
    except:
        pass
        
    response = await call_next(request)
    
    try:
        with open("debug.log", "a") as f:
            f.write(f"RES: {response.status_code}\n\n")
    except:
        pass
        
    return response

# Include routers
app.include_router(auth_router)
app.include_router(employee_router)
app.include_router(employee_chat_router)
app.include_router(hr_router)
app.include_router(finance_router)
app.include_router(workstream_router)
app.include_router(calendar_router)
app.include_router(notification_router)
app.include_router(interview_router)
app.include_router(document_router)
app.include_router(leave_router)
from routes.public_chat_routes import router as public_chat_router
app.include_router(public_chat_router)
from routes.admin_routes import router as admin_router
from routes.upload_routes import router as upload_router
app.include_router(admin_router)
app.include_router(upload_router)
app.include_router(learning_router)
app.include_router(landing_router)
app.include_router(attendance_router)

# Add Middleware (Last added = Outermost for Request)
from starlette.middleware.sessions import SessionMiddleware
from config import SECRET_KEY
app.add_middleware(SessionMiddleware, secret_key=SECRET_KEY)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for documents
# Mount static files for documents and attendance
os.makedirs("uploads", exist_ok=True)
os.makedirs("uploads/attendance", exist_ok=True)
app.mount("/static/documents", StaticFiles(directory="uploads"), name="documents")
app.mount("/static/attendance", StaticFiles(directory="uploads/attendance"), name="attendance")




@app.get("/")
def read_root():
    """Health check endpoint."""
    return {
        "message": "Karyam.ai API",
        "version": "1.0.0",
        "status": "healthy",
        "docs": "/docs"
    }


@app.get("/health")
def health_check():
    """Health check for monitoring."""
    return {"status": "healthy"}


if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
