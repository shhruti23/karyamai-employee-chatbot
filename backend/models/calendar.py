import uuid
from typing import Optional
from sqlmodel import Field, SQLModel

class CalendarEvent(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    title: str
    description: Optional[str] = None
    date: str
    start_time: Optional[str] = None
    end_time: Optional[str] = None
    type: str = "meeting"
    # Store attendees as comma-separated string
    attendees: Optional[str] = None
