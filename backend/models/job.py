import uuid
from typing import Optional
from sqlmodel import Field, SQLModel

class JobPosting(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    title: str
    department: str
    location: str
    type: str  # Full-time, Part-time, Contract, Internship
    description: str
    requirements: Optional[str] = None
    salary_range: Optional[str] = None
    posting_platforms: Optional[str] = None  # Comma-separated list
    status: str = "Open"  # Open, Closed, Draft
    posted_date: str
    created_at: str
    updated_at: str
