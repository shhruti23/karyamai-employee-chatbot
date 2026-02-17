"""
Application configuration and settings
"""
import os
from dotenv import load_dotenv

load_dotenv()

# JWT Configuration
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24  # 24 hours

# CORS Configuration
# Parse CORS_ORIGINS from environment variable (comma-separated)
_cors_origins_str = os.getenv("CORS_ORIGINS", "")
if _cors_origins_str:
    CORS_ORIGINS = [origin.strip() for origin in _cors_origins_str.split(",") if origin.strip()]
else:
    CORS_ORIGINS = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]

# Frontend URL for redirects
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")

# Database Configuration (for future use)
DATABASE_URL = os.getenv("DATABASE_URL", "")

# OAuth Configuration
GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID", "")
GOOGLE_CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET", "")

# Feature Flags
MOCK_OAUTH_ENABLED = os.getenv("MOCK_OAUTH_ENABLED", "True").lower() == "true"


# LLM Configuration
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")

# Logging for debugging deployment
print("="*60)
print(f"🔧 CONFIGURATION LOADED")
print(f"   FRONTEND_URL: {FRONTEND_URL}")
print(f"   CORS_ORIGINS: {CORS_ORIGINS}")
print(f"   GOOGLE_CLIENT_ID: {GOOGLE_CLIENT_ID[:10]}..." if GOOGLE_CLIENT_ID else "   GOOGLE_CLIENT_ID: Not Set")
print(f"   MOCK_OAUTH_ENABLED: {MOCK_OAUTH_ENABLED}")
print("="*60)

if not MOCK_OAUTH_ENABLED and "localhost" in FRONTEND_URL:
    print("⚠️  WARNING: MOCK_OAUTH is DISABLED but FRONTEND_URL is set to localhost!")
    print("    This will likely cause OAuth redirects to fail in production.")



