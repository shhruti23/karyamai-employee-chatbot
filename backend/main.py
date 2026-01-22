"""
Karyam.ai Backend API
FastAPI application with all routes for the corporate dashboard
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from config import CORS_ORIGINS
from routes.auth_routes import router as auth_router
from routes.employee_routes import router as employee_router
from routes.hr_routes import router as hr_router
from routes.finance_routes import router as finance_router
from routes.workstream_routes import router as workstream_router
from routes.calendar_routes import router as calendar_router


# Create FastAPI app
app = FastAPI(
    title="Karyam.ai API",
    description="Backend API for Karyam.ai Corporate Dashboard",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(employee_router)
app.include_router(hr_router)
app.include_router(finance_router)
app.include_router(workstream_router)
app.include_router(calendar_router)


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
