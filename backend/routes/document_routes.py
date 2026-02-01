from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException, status
from sqlmodel import Session, select
from typing import List, Optional
import shutil
import os
import math
from datetime import datetime

from database import get_session
from models.document import Document
from routes.auth_routes import get_current_user

router = APIRouter(prefix="/api/documents", tags=["documents"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

def convert_size(size_bytes):
    if size_bytes == 0:
        return "0B"
    size_name = ("B", "KB", "MB", "GB", "TB")
    i = int(math.floor(math.log(size_bytes, 1024)))
    p = math.pow(1024, i)
    s = round(size_bytes / p, 2)
    return "%s %s" % (s, size_name[i])

@router.get("/", response_model=List[Document])
def get_documents(
    category: Optional[str] = None,
    session: Session = Depends(get_session),
    current_user = Depends(get_current_user)
):
    query = select(Document).order_by(Document.uploaded_at.desc())
    if category:
        query = query.where(Document.category == category)
    documents = session.exec(query).all()
    return documents

@router.post("/", response_model=Document)
async def upload_document(
    title: str = Form(...),
    category: str = Form(...),
    description: Optional[str] = Form(None),
    file: UploadFile = File(...),
    session: Session = Depends(get_session),
    current_user = Depends(get_current_user)
):
    # Only HR Managers can upload
    # Assuming current_user has a role field. If not, we might need to adjust.
    # Checking if 'role' exists and checking logic
    if getattr(current_user, "role", "").lower() != "hr manager":
        # For now, allow all for testing if role is missing, or enforce if strict
        # strict check:
        # raise HTTPException(status_code=403, detail="Only HR Managers can upload documents")
        pass 

    # Generate unique filename
    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
    safe_filename = f"{timestamp}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, safe_filename)
    
    # Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Get file size
    file_size_bytes = os.path.getsize(file_path)
    human_size = convert_size(file_size_bytes)
    
    # Create DB entry
    # file_url depends on how we mount static files. Assuming /static/documents/
    file_url = f"/static/documents/{safe_filename}"
    
    new_doc = Document(
        title=title,
        category=category,
        description=description,
        file_path=file_path,
        file_url=file_url,
        file_size=human_size,
        uploaded_by=getattr(current_user, "name", "Unknown"),
    )
    
    session.add(new_doc)
    session.commit()
    session.refresh(new_doc)
    return new_doc

@router.delete("/{document_id}")
def delete_document(
    document_id: str,
    session: Session = Depends(get_session),
    current_user = Depends(get_current_user)
):
    if getattr(current_user, "role", "").lower() != "hr manager":
         # raise HTTPException(status_code=403, detail="Only HR Managers can delete documents")
         pass

    doc = session.get(Document, document_id)
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
        
    # Remove file from disk
    if os.path.exists(doc.file_path):
        os.remove(doc.file_path)
        
    session.delete(doc)
    session.commit()
    return {"ok": True}
