import uuid
from typing import Optional, List
from sqlmodel import Field, SQLModel, Relationship

class Project(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    name: str
    key: str
    color: str
    lead: str
    type: str

class Epic(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    name: str
    color: str
    project_id: str

class Sprint(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    name: str
    project_id: str
    start_date: str
    end_date: str
    status: str = "future"
    goal: Optional[str] = None

class Task(SQLModel, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    key: str
    title: str
    description: Optional[str] = None
    type: str
    status: str = "todo"
    priority: str = "medium"
    
    # Store assignees/reporters as simple ID/Name JSON or just ID for now
    # For this migration, we'll store the ID fields, and maybe the JSON structs if we use a string field.
    # To keep it SQL-friendly, let's store IDs.
    assignee_id: Optional[str] = None
    assignee_name: Optional[str] = None
    assignee_avatar: Optional[str] = None
    
    reporter_id: str
    reporter_name: str
    reporter_avatar: str
    
    project_id: str
    epic_id: Optional[str] = None
    sprint_id: Optional[str] = None
    story_points: Optional[int] = None
    due_date: Optional[str] = None
    
    # Simple comma separated strings for labels
    labels: Optional[str] = None
    
    created_at: str
    updated_at: str
    comments_count: int = 0
    attachments_count: int = 0
