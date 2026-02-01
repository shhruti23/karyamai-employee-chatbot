import uuid
from typing import Optional
from sqlmodel import Field, SQLModel
from datetime import datetime

class Document(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    title: str
    category: str
    description: Optional[str] = None
    file_path: str  # Path on the server
    file_url: str   # URL for frontend access
    file_size: str  # Human readable size
    uploaded_by: str
    uploaded_at: datetime = Field(default_factory=datetime.utcnow)
