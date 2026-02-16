from typing import Optional
from sqlmodel import Field, SQLModel

class User(SQLModel, table=True):
    id: str = Field(primary_key=True)
    name: str
    email: str = Field(index=True)
    role: str
    department: str
    position: Optional[str] = None
    avatar: Optional[str] = None
    phone: Optional[str] = None
    password: str  # In a real app, this should be hashed
