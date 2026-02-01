"""
Notification Model for user notifications
"""
import uuid
from typing import Optional
from sqlmodel import Field, SQLModel
from datetime import datetime


class Notification(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    user_id: str = Field(index=True)  # The user who receives the notification
    title: str
    message: str
    type: str = "info"  # info, success, warning, error, expense_approved, expense_rejected
    reference_type: Optional[str] = None  # expense, task, calendar, etc.
    reference_id: Optional[str] = None  # ID of the related entity
    is_read: bool = False
    created_at: str = Field(default_factory=lambda: datetime.now().isoformat())
