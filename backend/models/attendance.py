
import uuid
from typing import Optional, List
from sqlmodel import Field, SQLModel, Relationship
from datetime import datetime
import json

class Attendance(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    employee_id: str = Field(index=True)
    employee_name: str
    date: str = Field(index=True)  # YYYY-MM-DD
    
    # Timestamps
    clock_in: Optional[str] = None  # ISO Format
    clock_out: Optional[str] = None # ISO Format
    
    # Break Management
    break_logs: Optional[str] = Field(default="[]") # JSON list of objects: [{"start": "...", "end": "..."}]
    total_break_minutes: int = Field(default=0)
    
    # Validation & Evidence
    clock_in_location: Optional[str] = None # "Lat,Long" or IP
    clock_out_location: Optional[str] = None
    clock_in_image: Optional[str] = None # URL/Path to selfie image
    clock_out_image: Optional[str] = None # URL/Path to selfie image
    
    # Calculation
    total_hours: float = 0.0 # Net hours (Gross - Breaks)
    status: str = "Absent" # Present, Absent, Half-Day, On-Leave, On-Duty
    
    # Regularization / Correction
    is_regularized: bool = Field(default=False)
    regularization_status: str = "None" # None, Pending, Approved, Rejected
    regularization_reason: Optional[str] = None
    regularization_notes: Optional[str] = None # Manager comments
    
    # Metadata
    created_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())

class AttendanceRegularizationRequest(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    attendance_id: str = Field(foreign_key="attendance.id")
    employee_id: str
    employee_name: str
    manager_id: str
    date: str
    
    # The corrected values requested
    original_clock_in: Optional[str] = None
    original_clock_out: Optional[str] = None
    requested_clock_in: Optional[str] = None
    requested_clock_out: Optional[str] = None
    reason: str
    
    status: str = "Pending" # Pending, Approved, Rejected
    manager_comments: Optional[str] = None
    
    created_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
