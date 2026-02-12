from datetime import datetime
from typing import Optional
from sqlmodel import SQLModel, Field

class InterestedPerson(SQLModel, table=True):
    # Table name will default to 'interestedperson' or snake case. SQLModel uses snake_case by default.
    # But user asked for 'people_interested_list'.
    __tablename__ = "people_interested_list"

    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(index=True)
    phone_number: str
    email: str = Field(index=True)
    org_strength: str
    why_need_software: str
    role: str
    primary_challenge: str = Field(nullable=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
