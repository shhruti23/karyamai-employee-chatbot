
import uuid
from typing import Optional
from sqlmodel import Field, SQLModel
from datetime import datetime

class Attendance(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    employee_id: str = Field(index=True)
    employee_name: str
    date: str = Field(index=True)  # YYYY-MM-DD
    clock_in: str  # ISO Format
    clock_out: Optional[str] = None # ISO Format
    total_hours: float = 0.0
    status: str = "Present" # Present, Absent, Half-Day, On-Leave
    notes: Optional[str] = None # For "Forgot ID" etc.
    
    # Metadata
    created_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
