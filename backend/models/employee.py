from typing import Optional, List
from sqlmodel import Field, SQLModel, Relationship

class Employee(SQLModel, table=True):
    id: str = Field(primary_key=True)
    name: str = Field(index=True)
    email: str = Field(index=True)
    role: str
    department: str
    position: Optional[str] = None
    avatar: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    status: str = "available"
    workload_level: str = "medium"
    workload_percentage: int = 0
    active_tasks: int = 0
    logged_hours: int = 0
    attendance_percentage: float = 100.0

class PerformanceReview(SQLModel, table=True):
    id: str = Field(primary_key=True)
    employee_id: str = Field(foreign_key="employee.id")
    employee_name: str
    reviewer_id: str
    reviewer_name: str
    period: str
    rating: float
    goals_met: int
    goals_total: int
    # For lists like strengths/improvements, we'd normally use a separate table or JSON column. 
    # For SQLite simple mock migration, we'll store as comma-separated string or use a JSON field if available.
    # Using simple strings for now to keep it simple and compatible.
    strengths: str 
    improvements: str
    comments: Optional[str] = None
    status: str = "draft"
    created_at: str
    updated_at: str

class Candidate(SQLModel, table=True):
    id: str = Field(primary_key=True)
    name: str
    email: str
    phone: Optional[str] = None
    position: str
    department: str
    status: str = "applied"
    resume_url: Optional[str] = None
    notes: Optional[str] = None
    rating: Optional[float] = None
    applied_at: str

class OnboardingChecklist(SQLModel, table=True):
    id: str = Field(primary_key=True)
    employee_id: str
    employee_name: str
    start_date: str
    progress: float = 0.0
    
    tasks: List["OnboardingTask"] = Relationship(back_populates="checklist")

class OnboardingTask(SQLModel, table=True):
    id: str = Field(primary_key=True)
    checklist_id: str = Field(foreign_key="onboardingchecklist.id")
    title: str
    description: Optional[str] = None
    assignee: str
    due_date: str
    status: str = "pending"
    
    checklist: Optional[OnboardingChecklist] = Relationship(back_populates="tasks")
