
import uuid
from typing import Optional
from sqlmodel import Field, SQLModel, Relationship
from datetime import datetime

class LeaveRequest(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    employee_id: str = Field(index=True)
    employee_name: str
    manager_id: Optional[str] = Field(index=True) # ID of the manager responsible
    
    start_date: str # ISO format YYYY-MM-DD
    end_date: str   # ISO format YYYY-MM-DD
    leave_type: str # PTO, Sick, etc.
    reason: Optional[str] = None
    
    status: str = "pending" # pending, approved, rejected
    
    # Audit
    created_at: str = Field(default_factory=lambda: datetime.now().isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now().isoformat())
    approved_at: Optional[str] = None
    approved_by: Optional[str] = None # Name of manager
