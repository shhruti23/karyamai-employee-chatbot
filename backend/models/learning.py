import uuid
from typing import Optional
from sqlmodel import Field, SQLModel
from datetime import datetime


class CourseProgress(SQLModel, table=True):
    """Model to track employee course completion progress"""
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    employee_id: str = Field(index=True)
    employee_name: str
    course_id: str = Field(index=True)
    course_title: str
    course_category: str
    course_provider: str
    progress: int = 0  # Percentage 0-100
    status: str = "pending"  # pending, in-progress, completed
    started_at: Optional[str] = None
    completed_at: Optional[str] = None
    declaration_confirmed: bool = False  # Self-declaration confirmation
    declaration_timestamp: Optional[str] = None  # When they declared completion
    notes: Optional[str] = None


class CourseProgressCreate(SQLModel):
    """Schema for creating/updating course progress"""
    course_id: str
    course_title: str
    course_category: str
    course_provider: str


class CourseCompletionDeclaration(SQLModel):
    """Schema for self-declaration of course completion"""
    course_id: str
    declaration_confirmed: bool = True
    notes: Optional[str] = None
