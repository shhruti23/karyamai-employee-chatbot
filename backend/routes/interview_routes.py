"""
Interview Routes - Automated Interviewer Allocation System
Handles interview slot management, interviewer matching, broadcast, and acceptance
"""
from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from datetime import datetime
from sqlmodel import Session, select
import uuid

from database import get_session
from schemas import (
    InterviewSlotResponse,
    InterviewSlotsSubmit,
    InterviewRequestResponse,
    MatchedInterviewerResponse,
    InterviewAcceptResponse,
    CalendarEventCreate,
    CalendarEventResponse,
)
from models.interview import InterviewSlot, InterviewRequest
from models.employee import Employee, Candidate
from models.calendar import CalendarEvent
from models.notification import Notification
from models.auth import User
from auth import get_current_user
from routes.notification_routes import create_notification

router = APIRouter(prefix="/interviews", tags=["Interviews"])


def generate_id() -> str:
    return str(uuid.uuid4())


def get_user_id_from_employee(session: Session, employee_id: str) -> Optional[str]:
    """
    Get the corresponding user ID for an employee ID by matching email.
    This is needed because notifications use user_id, not employee_id.
    """
    employee = session.get(Employee, employee_id)
    if not employee or not employee.email:
        return None
    
    # Find user with matching email
    user = session.exec(
        select(User).where(User.email == employee.email)
    ).first()
    
    return user.id if user else None


# Interview level hierarchy for comparison
INTERVIEW_LEVEL_HIERARCHY = {
    "L1": 1,
    "L2": 2,
    "Senior": 3,
    "Lead": 4,
    "Manager": 5,
    "Director": 6,
}


def get_level_rank(level: str) -> int:
    """Get numeric rank for an interview level. Defaults to 0 if not found."""
    return INTERVIEW_LEVEL_HIERARCHY.get(level, 0)


def skills_match(employee_skills: str, candidate_skills: str) -> bool:
    """
    Check if employee has at least one matching skill with candidate requirements.
    Skills are stored as comma-separated strings.
    """
    if not employee_skills or not candidate_skills:
        return False
    
    emp_skills = set(s.strip().lower() for s in employee_skills.split(","))
    cand_skills = set(s.strip().lower() for s in candidate_skills.split(","))
    
    # Employee must have at least one matching skill
    return bool(emp_skills & cand_skills)


def find_qualified_interviewers(
    session: Session,
    candidate: Candidate,
    required_level: Optional[str] = None
) -> List[Employee]:
    """
    Find employees who are qualified to interview a candidate.
    Matching strategy (in order of priority):
    1. Skills match + interview level check (strictest)
    2. Skills match only (if no level-matching interviewers found)
    3. Same department match (fallback if no skill matches)
    
    All results are filtered to only include employees marked as interviewers.
    """
    query = select(Employee).where(Employee.is_interviewer == True)
    employees = session.exec(query).all()
    
    import logging
    logger = logging.getLogger(__name__)
    logger.info(f"Found {len(employees)} interviewers total. Candidate skills: {candidate.skills}, level: {required_level}")
    
    skill_and_level_match = []
    skill_match_only = []
    dept_match = []
    
    for emp in employees:
        has_skill = skills_match(emp.skills, candidate.skills)
        same_dept = emp.department and candidate.department and emp.department.lower() == candidate.department.lower()
        
        if has_skill:
            # Check interview level if required
            if required_level:
                emp_rank = get_level_rank(emp.interview_level or "")
                req_rank = get_level_rank(required_level)
                if emp_rank >= req_rank:
                    skill_and_level_match.append(emp)
                else:
                    skill_match_only.append(emp)
            else:
                skill_and_level_match.append(emp)
        elif same_dept:
            dept_match.append(emp)
    
    # Return the best available matches
    if skill_and_level_match:
        logger.info(f"Found {len(skill_and_level_match)} skill+level matched interviewers")
        return skill_and_level_match
    elif skill_match_only:
        logger.info(f"Found {len(skill_match_only)} skill-only matched interviewers (level mismatch)")
        return skill_match_only
    elif dept_match:
        logger.info(f"No skill matches found. Using {len(dept_match)} same-department interviewers as fallback")
        return dept_match
    else:
        # Last resort: return ALL interviewers so the broadcast can proceed
        logger.info(f"No matching interviewers found by skill or department. Returning all {len(employees)} interviewers.")
        return employees


def check_interviewer_availability(
    session: Session, 
    employee_id: str, 
    start_time: str, 
    end_time: str
) -> bool:
    """
    Check if an employee is available during the given time slot.
    Checks against CalendarEvent and existing scheduled InterviewSlots.
    """
    # Parse times
    try:
        slot_start = datetime.fromisoformat(start_time.replace('Z', '+00:00'))
        slot_end = datetime.fromisoformat(end_time.replace('Z', '+00:00'))
    except ValueError:
        return True  # If parsing fails, assume available
    
    # Check CalendarEvents - look for date overlap
    slot_date = slot_start.strftime("%Y-%m-%d")
    
    events = session.exec(
        select(CalendarEvent)
        .where(CalendarEvent.date == slot_date)
    ).all()
    
    for event in events:
        # Check if employee is an attendee
        attendees = event.attendees.split(",") if event.attendees else []
        if employee_id not in attendees:
            continue
        
        # Check time overlap
        if event.start_time and event.end_time:
            try:
                event_start = datetime.strptime(f"{slot_date} {event.start_time}", "%Y-%m-%d %H:%M")
                event_end = datetime.strptime(f"{slot_date} {event.end_time}", "%Y-%m-%d %H:%M")
                
                # Check for overlap
                if not (slot_end <= event_start or slot_start >= event_end):
                    return False
            except ValueError:
                continue
    
    # Check existing scheduled interview slots
    existing_slots = session.exec(
        select(InterviewSlot)
        .where(
            InterviewSlot.interviewer_id == employee_id,
            InterviewSlot.status == "scheduled"
        )
    ).all()
    
    for existing in existing_slots:
        try:
            existing_start = datetime.fromisoformat(existing.start_time.replace('Z', '+00:00'))
            existing_end = datetime.fromisoformat(existing.end_time.replace('Z', '+00:00'))
            
            # Check for overlap
            if not (slot_end <= existing_start or slot_start >= existing_end):
                return False
        except ValueError:
            continue
    
    return True


# ============== HR / CANDIDATE ENDPOINTS ==============

@router.get("/candidates/{candidate_id}/match-interviewers", response_model=List[MatchedInterviewerResponse])
async def preview_matched_interviewers(
    candidate_id: str,
    level: Optional[str] = Query(None, description="Required interview level"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Preview qualified interviewers for a candidate.
    HR can use this to see who might be available to interview.
    """
    candidate = session.get(Candidate, candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    # Use candidate's interview stage as level if not specified
    required_level = level or candidate.interview_stage
    
    qualified = find_qualified_interviewers(session, candidate, required_level)
    
    if not qualified:
        return []
    
    return [
        MatchedInterviewerResponse(
            id=emp.id,
            name=emp.name,
            email=emp.email,
            department=emp.department,
            skills=emp.skills,
            interview_level=emp.interview_level
        )
        for emp in qualified
    ]


@router.post("/candidates/{candidate_id}/slots", response_model=List[InterviewSlotResponse])
async def submit_interview_slots(
    candidate_id: str,
    slots_data: InterviewSlotsSubmit,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Submit preferred interview time slots for a candidate.
    This will:
    1. Create InterviewSlot entries with status="proposed"
    2. Find qualified interviewers
    3. Create InterviewRequest entries for each
    4. Send notifications to qualified interviewers
    """
    candidate = session.get(Candidate, candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    if not slots_data.slots:
        raise HTTPException(status_code=400, detail="At least one slot is required")
    
    # Find qualified interviewers
    qualified = find_qualified_interviewers(session, candidate, candidate.interview_stage)
    
    if not qualified:
        raise HTTPException(
            status_code=400, 
            detail="No qualified interviewers found. Please ensure there are employees with matching skills and is_interviewer enabled."
        )
    
    created_slots = []
    now = datetime.now().isoformat()
    
    for slot_input in slots_data.slots:
        # Create the interview slot
        slot = InterviewSlot(
            id=generate_id(),
            candidate_id=candidate_id,
            start_time=slot_input.start_time,
            end_time=slot_input.end_time,
            status="proposed",
            created_at=now,
            updated_at=now
        )
        session.add(slot)
        
        # Create interview requests for qualified interviewers who are available
        for emp in qualified:
            if check_interviewer_availability(session, emp.id, slot_input.start_time, slot_input.end_time):
                request = InterviewRequest(
                    id=generate_id(),
                    slot_id=slot.id,
                    employee_id=emp.id,
                    status="pending",
                    created_at=now
                )
                session.add(request)
                
                # Get the user ID corresponding to this employee
                user_id = get_user_id_from_employee(session, emp.id)
                
                # Create notification for the interviewer (only if we found a matching user)
                if user_id:
                    create_notification(
                        session=session,
                        user_id=user_id,  # Use the actual user_id, not employee_id
                        title="Interview Request",
                        message=f"You have a new interview request for {candidate.name} ({candidate.position}) on {slot_input.start_time[:10]}",
                        notification_type="interview_request",
                        reference_type="interview_request",
                        reference_id=request.id
                    )
        
        created_slots.append(slot)
    
    session.commit()
    
    # Update candidate status to "interview" if not already
    if candidate.status in ["applied", "screening"]:
        candidate.status = "interview"
        session.add(candidate)
        session.commit()
    
    # Build response with candidate name
    return [
        InterviewSlotResponse(
            id=slot.id,
            candidate_id=slot.candidate_id,
            interviewer_id=slot.interviewer_id,
            start_time=slot.start_time,
            end_time=slot.end_time,
            status=slot.status,
            meet_link=slot.meet_link,
            created_at=slot.created_at,
            updated_at=slot.updated_at,
            candidate_name=candidate.name
        )
        for slot in created_slots
    ]


@router.get("/candidates/{candidate_id}/slots", response_model=List[InterviewSlotResponse])
async def get_candidate_slots(
    candidate_id: str,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get all interview slots for a candidate."""
    candidate = session.get(Candidate, candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    slots = session.exec(
        select(InterviewSlot).where(InterviewSlot.candidate_id == candidate_id)
    ).all()
    
    result = []
    for slot in slots:
        interviewer_name = None
        if slot.interviewer_id:
            interviewer = session.get(Employee, slot.interviewer_id)
            interviewer_name = interviewer.name if interviewer else None
        
        result.append(InterviewSlotResponse(
            id=slot.id,
            candidate_id=slot.candidate_id,
            interviewer_id=slot.interviewer_id,
            start_time=slot.start_time,
            end_time=slot.end_time,
            status=slot.status,
            meet_link=slot.meet_link,
            created_at=slot.created_at,
            updated_at=slot.updated_at,
            candidate_name=candidate.name,
            interviewer_name=interviewer_name
        ))
    
    return result


# ============== EMPLOYEE / INTERVIEWER ENDPOINTS ==============

@router.get("/requests", response_model=List[InterviewRequestResponse])
async def list_interview_requests(
    status: Optional[str] = Query(None, description="Filter by status"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    List pending interview requests for the logged-in user.
    Shows requests where the current user is the potential interviewer.
    """
    # First, find the employee ID that corresponds to this user
    # by matching the user's email to the employee's email
    employee = session.exec(
        select(Employee).where(Employee.email == current_user.email)
    ).first()
    
    if not employee:
        # User is not an employee (interviewer), return empty list
        return []
    
    query = select(InterviewRequest).where(
        InterviewRequest.employee_id == employee.id  # Use employee ID, not user ID
    )
    
    if status:
        query = query.where(InterviewRequest.status == status)
    else:
        # By default, only show pending requests
        query = query.where(InterviewRequest.status == "pending")
    
    requests = session.exec(query).all()
    
    result = []
    for req in requests:
        # Get slot details
        slot = session.get(InterviewSlot, req.slot_id)
        if not slot:
            continue
        
        # Skip if slot is no longer proposed (already taken)
        if slot.status != "proposed":
            continue
        
        # Get candidate details
        candidate = session.get(Candidate, slot.candidate_id)
        if not candidate:
            continue
        
        slot_response = InterviewSlotResponse(
            id=slot.id,
            candidate_id=slot.candidate_id,
            interviewer_id=slot.interviewer_id,
            start_time=slot.start_time,
            end_time=slot.end_time,
            status=slot.status,
            meet_link=slot.meet_link,
            created_at=slot.created_at,
            updated_at=slot.updated_at,
            candidate_name=candidate.name
        )
        
        result.append(InterviewRequestResponse(
            id=req.id,
            slot_id=req.slot_id,
            employee_id=req.employee_id,
            status=req.status,
            created_at=req.created_at,
            slot=slot_response,
            candidate_name=candidate.name,
            candidate_skills=candidate.skills,
            candidate_position=candidate.position
        ))
    
    return result


@router.post("/requests/{request_id}/accept", response_model=InterviewAcceptResponse)
async def accept_interview_request(
    request_id: str,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Accept an interview request.
    First-come-first-served: only works if slot is still open.
    """
    # Get the request
    request = session.get(InterviewRequest, request_id)
    if not request:
        raise HTTPException(status_code=404, detail="Interview request not found")
    
    # Find the employee ID for the current user by matching email
    employee = session.exec(
        select(Employee).where(Employee.email == current_user.email)
    ).first()
    
    if not employee:
        raise HTTPException(status_code=403, detail="User is not registered as an employee")
    
    # Verify ownership (compare employee_id, not user_id)
    if request.employee_id != employee.id:
        raise HTTPException(status_code=403, detail="Not authorized to accept this request")
    
    # Check if already processed
    if request.status != "pending":
        raise HTTPException(status_code=400, detail=f"Request already {request.status}")
    
    # Get the slot
    slot = session.get(InterviewSlot, request.slot_id)
    if not slot:
        raise HTTPException(status_code=404, detail="Interview slot not found")
    
    # CONCURRENCY CHECK: Ensure slot is still open
    if slot.status != "proposed":
        raise HTTPException(
            status_code=409, 
            detail="This interview slot has already been taken by another interviewer"
        )
    
    # Get candidate for details
    candidate = session.get(Candidate, slot.candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    now = datetime.now()
    now_str = now.isoformat()
    
    # Accept the request and schedule the slot
    request.status = "accepted"
    slot.interviewer_id = employee.id  # Use employee_id, not user_id
    slot.status = "scheduled"
    slot.updated_at = now_str
    
    # Generate a mock meet link
    slot.meet_link = f"https://meet.karyam.ai/{slot.id[:8]}"
    
    session.add(request)
    session.add(slot)
    
    # Expire all other requests for this slot
    other_requests = session.exec(
        select(InterviewRequest)
        .where(
            InterviewRequest.slot_id == request.slot_id,
            InterviewRequest.id != request_id
        )
    ).all()
    
    for other in other_requests:
        other.status = "expired"
        session.add(other)
        
        # Delete notifications for expired requests
        expired_notifs = session.exec(
            select(Notification)
            .where(
                Notification.reference_type == "interview_request",
                Notification.reference_id == other.id
            )
        ).all()
        for notif in expired_notifs:
            session.delete(notif)
    
    # Create a calendar event for the interview
    slot_date = slot.start_time[:10]  # Extract date portion
    slot_start_time = slot.start_time[11:16] if len(slot.start_time) > 10 else "09:00"
    slot_end_time = slot.end_time[11:16] if len(slot.end_time) > 10 else "10:00"
    
    calendar_event = CalendarEvent(
        id=generate_id(),
        title=f"Interview: {candidate.name} - {candidate.position}",
        description=f"Interview with candidate {candidate.name} for {candidate.position} position.\n\nMeet Link: {slot.meet_link}",
        date=slot_date,
        start_time=slot_start_time,
        end_time=slot_end_time,
        type="meeting",
        attendees=current_user.id  # Just the interviewer for now
    )
    session.add(calendar_event)
    
    # Notify HR/creator about the acceptance
    create_notification(
        session=session,
        user_id=current_user.id,  # Notify the interviewer (confirmation)
        title="Interview Scheduled",
        message=f"You have been assigned to interview {candidate.name} for {candidate.position} on {slot_date}",
        notification_type="interview_scheduled",
        reference_type="interview_slot",
        reference_id=slot.id
    )
    
    session.commit()
    
    # Get interviewer name - use the employee object we already found (not user id)
    interviewer = employee
    
    return InterviewAcceptResponse(
        message="Interview request accepted successfully",
        slot=InterviewSlotResponse(
            id=slot.id,
            candidate_id=slot.candidate_id,
            interviewer_id=slot.interviewer_id,
            start_time=slot.start_time,
            end_time=slot.end_time,
            status=slot.status,
            meet_link=slot.meet_link,
            created_at=slot.created_at,
            updated_at=slot.updated_at,
            candidate_name=candidate.name,
            interviewer_name=interviewer.name if interviewer else None
        ),
        calendar_event_id=calendar_event.id
    )


@router.post("/requests/{request_id}/decline")
async def decline_interview_request(
    request_id: str,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Decline an interview request.
    """
    # Get the request
    request = session.get(InterviewRequest, request_id)
    if not request:
        raise HTTPException(status_code=404, detail="Interview request not found")
    
    # Find the employee ID for the current user by matching email
    employee = session.exec(
        select(Employee).where(Employee.email == current_user.email)
    ).first()
    
    if not employee:
        raise HTTPException(status_code=403, detail="User is not registered as an employee")
    
    # Verify ownership (compare employee_id, not user_id)
    if request.employee_id != employee.id:
        raise HTTPException(status_code=403, detail="Not authorized to decline this request")
    
    # Check if already processed
    if request.status != "pending":
        raise HTTPException(status_code=400, detail=f"Request already {request.status}")
    
    request.status = "rejected"
    session.add(request)
    session.commit()
    
    return {"message": "Interview request declined"}


@router.get("/upcoming", response_model=List[InterviewSlotResponse])
async def get_upcoming_interviews(
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    List scheduled/upcoming interviews for the logged-in interviewer.
    """
    # Find the employee ID for the current user by matching email
    employee = session.exec(
        select(Employee).where(Employee.email == current_user.email)
    ).first()
    
    if not employee:
        return []  # User is not an employee
    
    slots = session.exec(
        select(InterviewSlot)
        .where(
            InterviewSlot.interviewer_id == employee.id,  # Use employee_id, not user_id
            InterviewSlot.status == "scheduled"
        )
    ).all()
    
    result = []
    for slot in slots:
        candidate = session.get(Candidate, slot.candidate_id)
        candidate_name = candidate.name if candidate else "Unknown"
        
        interviewer = session.get(Employee, slot.interviewer_id)
        interviewer_name = interviewer.name if interviewer else None
        
        result.append(InterviewSlotResponse(
            id=slot.id,
            candidate_id=slot.candidate_id,
            interviewer_id=slot.interviewer_id,
            start_time=slot.start_time,
            end_time=slot.end_time,
            status=slot.status,
            meet_link=slot.meet_link,
            created_at=slot.created_at,
            updated_at=slot.updated_at,
            candidate_name=candidate_name,
            interviewer_name=interviewer_name
        ))
    
    return result


@router.put("/{slot_id}/complete")
async def mark_interview_complete(
    slot_id: str,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Mark an interview as completed."""
    slot = session.get(InterviewSlot, slot_id)
    if not slot:
        raise HTTPException(status_code=404, detail="Interview slot not found")
    
    # Find the employee ID for the current user by matching email
    employee = session.exec(
        select(Employee).where(Employee.email == current_user.email)
    ).first()
    
    if not employee:
        raise HTTPException(status_code=403, detail="User is not registered as an employee")
    
    # Verify the interviewer (compare employee_id, not user_id)
    if slot.interviewer_id != employee.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    if slot.status != "scheduled":
        raise HTTPException(status_code=400, detail="Only scheduled interviews can be marked complete")
    
    slot.status = "completed"
    slot.updated_at = datetime.now().isoformat()
    session.add(slot)
    session.commit()
    
    return {"message": "Interview marked as completed"}


@router.put("/{slot_id}/cancel")
async def cancel_interview(
    slot_id: str,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Cancel an interview slot."""
    slot = session.get(InterviewSlot, slot_id)
    if not slot:
        raise HTTPException(status_code=404, detail="Interview slot not found")
    
    if slot.status not in ["proposed", "scheduled"]:
        raise HTTPException(status_code=400, detail="Cannot cancel this interview")
    
    slot.status = "cancelled"
    slot.updated_at = datetime.now().isoformat()
    session.add(slot)
    
    # Expire all pending requests for this slot
    requests = session.exec(
        select(InterviewRequest)
        .where(
            InterviewRequest.slot_id == slot_id,
            InterviewRequest.status == "pending"
        )
    ).all()
    
    for req in requests:
        req.status = "expired"
        session.add(req)
    
    session.commit()
    
    return {"message": "Interview cancelled"}
