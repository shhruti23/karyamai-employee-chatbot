"""
Calendar and Team Routes
"""
from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from sqlmodel import Session, select
import uuid

from database import get_session
from schemas import (
    CalendarEventCreate, CalendarEventResponse,
    TeamMemberResponse
)
from models.calendar import CalendarEvent
from models.employee import Employee
from auth import get_current_user

router = APIRouter(tags=["Calendar & Team"])

def generate_id() -> str:
    return str(uuid.uuid4())

# ============== CALENDAR ==============

@router.get("/calendar/events", response_model=List[CalendarEventResponse])
async def list_calendar_events(
    type: Optional[str] = Query(None, description="Filter by event type"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List company/team events."""
    query = select(CalendarEvent)
    if type:
        query = query.where(CalendarEvent.type == type)
    
    events = session.exec(query).all()
    
    result = []
    for event in events:
        e_dict = event.model_dump()
        e_dict["attendees"] = event.attendees.split(",") if event.attendees else []
        result.append(CalendarEventResponse(**e_dict))
        
    return result


@router.post("/calendar/events", response_model=CalendarEventResponse, status_code=status.HTTP_201_CREATED)
async def create_calendar_event(
    event: CalendarEventCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Add a new calendar event."""
    event_data = event.model_dump()
    attendees = event_data.pop("attendees", [])
    
    new_event = CalendarEvent(
        id=generate_id(),
        attendees=",".join(attendees) if attendees else None,
        **event_data
    )
    
    session.add(new_event)
    session.commit()
    session.refresh(new_event)
    
    # Transform back
    e_dict = new_event.model_dump()
    e_dict["attendees"] = attendees
    
    return CalendarEventResponse(**e_dict)


@router.get("/calendar/events/{event_id}", response_model=CalendarEventResponse)
async def get_calendar_event(
    event_id: str,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get event details."""
    event = session.get(CalendarEvent, event_id)
    if not event:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Event not found")
        
    e_dict = event.model_dump()
    e_dict["attendees"] = event.attendees.split(",") if event.attendees else []
    
    return CalendarEventResponse(**e_dict)


@router.delete("/calendar/events/{event_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_calendar_event(
    event_id: str,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Delete a calendar event."""
    event = session.get(CalendarEvent, event_id)
    if not event:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Event not found")
    
    session.delete(event)
    session.commit()


# ============== TEAM DIRECTORY ==============

@router.get("/team/directory", response_model=List[TeamMemberResponse])
async def get_team_directory(
    department: Optional[str] = Query(None, description="Filter by department"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Public team directory (simplified view)."""
    query = select(Employee)
    if department:
        query = query.where(Employee.department == department)
        
    employees = session.exec(query).all()
    
    # Employee matches TeamMemberResponse structure mostly
    # But we explicitly map to be safe and cleaner
    return [
        TeamMemberResponse(
            id=emp.id,
            name=emp.name,
            role=emp.role,
            department=emp.department,
            email=emp.email,
            phone=emp.phone,
            location=emp.location,
            avatar=emp.avatar,
            status=emp.status
        )
        for emp in employees
    ]
