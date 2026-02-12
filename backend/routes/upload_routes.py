from fastapi import APIRouter, UploadFile, File, HTTPException, Depends, Request
from fastapi.responses import JSONResponse
import os
import uuid
from pathlib import Path
from auth import get_current_user
from models.auth import User

router = APIRouter(prefix="/upload", tags=["Uploads"])

UPLOAD_DIR = "uploads"
AVATAR_DIR = os.path.join(UPLOAD_DIR, "avatars")

# Ensure avatar directory exists
os.makedirs(AVATAR_DIR, exist_ok=True)

# Max file size: 5MB
MAX_FILE_SIZE = 5 * 1024 * 1024

@router.post("/avatar")
async def upload_avatar(
    request: Request,
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user)
):
    """
    Upload an avatar image. Returns the URL of the uploaded image.
    """
    # Validate file type
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image (jpg, png, gif, etc.)")
    
    # Read file content
    try:
        content = await file.read()
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Could not read file: {str(e)}")
    
    # Validate file size
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File size must be less than 5MB")
    
    if len(content) == 0:
        raise HTTPException(status_code=400, detail="File is empty")
    
    # Generate unique filename with safe extension
    original_extension = Path(file.filename).suffix.lower() if file.filename else ".jpg"
    allowed_extensions = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".jfif"]
    if original_extension not in allowed_extensions:
        original_extension = ".jpg"
    
    unique_filename = f"{uuid.uuid4()}{original_extension}"
    file_path = os.path.join(AVATAR_DIR, unique_filename)
    
    # Ensure directory exists (in case it was deleted)
    os.makedirs(AVATAR_DIR, exist_ok=True)
    
    # Write file
    try:
        with open(file_path, "wb") as buffer:
            buffer.write(content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Could not save file: {str(e)}")
    
    # Build URL - use the request's base URL if available, otherwise use API_BASE_URL env var
    # This ensures the URL works in both dev and production
    api_base_url = os.getenv("API_BASE_URL", "")
    if not api_base_url:
        # Construct base URL from request
        scheme = request.headers.get("x-forwarded-proto", request.url.scheme)
        host = request.headers.get("x-forwarded-host", request.headers.get("host", "localhost:8000"))
        api_base_url = f"{scheme}://{host}"
    
    url = f"{api_base_url}/static/documents/avatars/{unique_filename}"
    
    return {"url": url, "file_url": url, "filename": unique_filename}

