"""
Interview Models for automated interviewer allocation
"""
from typing import Optional
from sqlmodel import Field, SQLModel
from datetime import datetime


class InterviewSlot(SQLModel, table=True):
    """
    Represents a time slot for an interview.
    Initially proposed by candidate, then assigned to an interviewer.
    """
    id: str = Field(primary_key=True)
    candidate_id: str = Field(foreign_key="candidate.id", index=True)
    interviewer_id: Optional[str] = Field(default=None, foreign_key="employee.id")
    start_time: str  # ISO datetime format
    end_time: str  # ISO datetime format
    status: str = "proposed"  # proposed, scheduled, completed, cancelled
    meet_link: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now().isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now().isoformat())


class InterviewRequest(SQLModel, table=True):
    """
    Represents a broadcast request to an employee for an interview slot.
    Multiple employees can receive requests for the same slot.
    """
    id: str = Field(primary_key=True)
    slot_id: str = Field(foreign_key="interviewslot.id", index=True)
    employee_id: str = Field(foreign_key="employee.id", index=True)
    status: str = "pending"  # pending, accepted, rejected, expired
    created_at: str = Field(default_factory=lambda: datetime.now().isoformat())
