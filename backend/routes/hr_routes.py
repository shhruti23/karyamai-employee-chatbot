"""
HR Routes - Performance Reviews, Recruitment, Onboarding
"""
from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from datetime import datetime
from sqlmodel import Session, select
import uuid

from database import get_session
from schemas import (
    PerformanceReviewCreate,
    PerformanceReviewUpdate,
    PerformanceReviewResponse,
    CandidateCreate,
    CandidateUpdate,
    CandidateResponse,
    OnboardingChecklist as OnboardingChecklistSchema,
    OnboardingTaskUpdate,
    OnboardingTask as OnboardingTaskSchema
)
from models.employee import (
    PerformanceReview, 
    Candidate, 
    OnboardingChecklist, 
    OnboardingTask,
    Employee
)
from auth import get_current_user, get_current_manager

router = APIRouter(prefix="/hr", tags=["HR"])

def generate_id() -> str:
    return str(uuid.uuid4())

# ============== PERFORMANCE REVIEWS ==============

@router.get("/reviews", response_model=List[PerformanceReviewResponse])
async def list_reviews(
    employee_id: Optional[str] = Query(None, description="Filter by employee"),
    status: Optional[str] = Query(None, description="Filter by status"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List performance reviews."""
    query = select(PerformanceReview)
    
    if employee_id:
        query = query.where(PerformanceReview.employee_id == employee_id)
    
    if status:
        query = query.where(PerformanceReview.status == status)
        
    reviews = session.exec(query).all()
    
    # Transform comma-separated strings back to lists
    result = []
    for r in reviews:
        r_dict = r.model_dump()
        r_dict['strengths'] = r.strengths.split(",") if r.strengths else []
        r_dict['improvements'] = r.improvements.split(",") if r.improvements else []
        result.append(PerformanceReviewResponse(**r_dict))
        
    return result


@router.post("/reviews", response_model=PerformanceReviewResponse, status_code=status.HTTP_201_CREATED)
async def create_review(
    review: PerformanceReviewCreate,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Create a new performance review. Managers only."""
    review_data = review.model_dump()
    
    # Transform lists to comma-separated strings
    strengths = ",".join(review_data.pop("strengths", []))
    improvements = ",".join(review_data.pop("improvements", []))
    
    now = datetime.now().strftime("%Y-%m-%d")
    
    new_review = PerformanceReview(
        id=generate_id(),
        strengths=strengths,
        improvements=improvements,
        created_at=now,
        updated_at=now,
        **review_data
    )
    
    session.add(new_review)
    session.commit()
    session.refresh(new_review)
    
    # Transform back for response
    r_dict = new_review.model_dump()
    r_dict['strengths'] = strengths.split(",") if strengths else []
    r_dict['improvements'] = improvements.split(",") if improvements else []
    
    return PerformanceReviewResponse(**r_dict)


@router.get("/reviews/{review_id}", response_model=PerformanceReviewResponse)
async def get_review(
    review_id: str,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get review details."""
    review = session.get(PerformanceReview, review_id)
    if not review:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Review not found"
        )
        
    r_dict = review.model_dump()
    r_dict['strengths'] = review.strengths.split(",") if review.strengths else []
    r_dict['improvements'] = review.improvements.split(",") if review.improvements else []
    
    return PerformanceReviewResponse(**r_dict)


@router.put("/reviews/{review_id}", response_model=PerformanceReviewResponse)
async def update_review(
    review_id: str,
    review_update: PerformanceReviewUpdate,
    current_user: dict = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Update a review. Managers only."""
    review = session.get(PerformanceReview, review_id)
    if not review:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Review not found"
        )
            
    update_data = review_update.model_dump(exclude_unset=True)
    
    if "strengths" in update_data:
        update_data["strengths"] = ",".join(update_data["strengths"])
        
    if "improvements" in update_data:
        update_data["improvements"] = ",".join(update_data["improvements"])
    
    update_data["updated_at"] = datetime.now().strftime("%Y-%m-%d")
    
    for key, value in update_data.items():
        setattr(review, key, value)
        
    session.add(review)
    session.commit()
    session.refresh(review)
    
    r_dict = review.model_dump()
    r_dict['strengths'] = review.strengths.split(",") if review.strengths else []
    r_dict['improvements'] = review.improvements.split(",") if review.improvements else []
    
    return PerformanceReviewResponse(**r_dict)


# ============== RECRUITMENT / CANDIDATES ==============

@router.get("/candidates", response_model=List[CandidateResponse])
async def list_candidates(
    department: Optional[str] = Query(None, description="Filter by department"),
    status: Optional[str] = Query(None, description="Filter by status"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List recruitment candidates."""
    query = select(Candidate)
    
    if department:
        query = query.where(Candidate.department == department)
    
    if status:
        query = query.where(Candidate.status == status)
        
    return session.exec(query).all()


@router.post("/candidates", response_model=CandidateResponse, status_code=status.HTTP_201_CREATED)
async def create_candidate(
    candidate: CandidateCreate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Add a new candidate."""
    new_candidate = Candidate(
        id=generate_id(),
        **candidate.model_dump(),
        applied_at=datetime.now().strftime("%Y-%m-%d")
    )
    session.add(new_candidate)
    session.commit()
    session.refresh(new_candidate)
    return new_candidate


@router.put("/candidates/{candidate_id}", response_model=CandidateResponse)
async def update_candidate(
    candidate_id: str,
    candidate_update: CandidateUpdate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Update candidate status/details."""
    candidate = session.get(Candidate, candidate_id)
    if not candidate:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Candidate not found"
        )
            
    update_data = candidate_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(candidate, key, value)
        
    session.add(candidate)
    session.commit()
    session.refresh(candidate)
    return candidate


# ============== ONBOARDING ==============

@router.get("/onboarding", response_model=List[OnboardingChecklistSchema])
async def get_onboarding_checklists(
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get onboarding checklists/status."""
    # Check if we need to auto-generate checklists for new employees
    # For now, we only fetch what exists
    checklists = session.exec(select(OnboardingChecklist)).all()
    
    # Transform to schema (handle lazy loading of tasks if needed)
    # SQLModel relationships should handle accessing .tasks
    return checklists


@router.put("/onboarding/tasks/{task_id}")
async def update_onboarding_task(
    task_id: str,
    task_update: OnboardingTaskUpdate,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Update onboarding task status."""
    task = session.get(OnboardingTask, task_id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    task.status = task_update.status
    session.add(task)
    session.commit()
    session.refresh(task)
    
    # Recalculate progress for the parent checklist
    checklist = session.get(OnboardingChecklist, task.checklist_id)
    if checklist:
        # We need to query all tasks to calculate progress
        all_tasks = session.exec(select(OnboardingTask).where(OnboardingTask.checklist_id == checklist.id)).all()
        if all_tasks:
            completed = sum(1 for t in all_tasks if t.status == "completed")
            checklist.progress = (completed / len(all_tasks)) * 100
            session.add(checklist)
            session.commit()
    
    return {"message": "Task updated successfully", "task": task}
