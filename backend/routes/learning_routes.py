"""
Learning Routes - API endpoints for course progress tracking
"""
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from typing import List, Optional
from datetime import datetime

from database import get_session
from models.learning import CourseProgress, CourseProgressCreate, CourseCompletionDeclaration

router = APIRouter(prefix="/learning", tags=["Learning"])


@router.get("/progress", response_model=List[CourseProgress])
def get_all_course_progress(
    employee_id: Optional[str] = None,
    session: Session = Depends(get_session)
):
    """Get all course progress records, optionally filtered by employee_id"""
    query = select(CourseProgress)
    if employee_id:
        query = query.where(CourseProgress.employee_id == employee_id)
    results = session.exec(query).all()
    return results


@router.get("/progress/{employee_id}", response_model=List[CourseProgress])
def get_employee_course_progress(
    employee_id: str,
    session: Session = Depends(get_session)
):
    """Get all course progress for a specific employee"""
    query = select(CourseProgress).where(CourseProgress.employee_id == employee_id)
    results = session.exec(query).all()
    return results


@router.get("/progress/{employee_id}/{course_id}", response_model=Optional[CourseProgress])
def get_single_course_progress(
    employee_id: str,
    course_id: str,
    session: Session = Depends(get_session)
):
    """Get progress for a specific course for a specific employee"""
    query = select(CourseProgress).where(
        CourseProgress.employee_id == employee_id,
        CourseProgress.course_id == course_id
    )
    result = session.exec(query).first()
    return result


@router.post("/progress/start", response_model=CourseProgress)
def start_course(
    employee_id: str,
    employee_name: str,
    course_data: CourseProgressCreate,
    session: Session = Depends(get_session)
):
    """Mark a course as started (in-progress)"""
    # Check if progress record already exists
    query = select(CourseProgress).where(
        CourseProgress.employee_id == employee_id,
        CourseProgress.course_id == course_data.course_id
    )
    existing = session.exec(query).first()
    
    if existing:
        # Update existing record if not already completed
        if existing.status != "completed":
            existing.status = "in-progress"
            existing.progress = max(existing.progress, 10)  # At least 10% when started
            if not existing.started_at:
                existing.started_at = datetime.now().isoformat()
            session.add(existing)
            session.commit()
            session.refresh(existing)
        return existing
    
    # Create new progress record
    progress = CourseProgress(
        employee_id=employee_id,
        employee_name=employee_name,
        course_id=course_data.course_id,
        course_title=course_data.course_title,
        course_category=course_data.course_category,
        course_provider=course_data.course_provider,
        progress=10,
        status="in-progress",
        started_at=datetime.now().isoformat()
    )
    session.add(progress)
    session.commit()
    session.refresh(progress)
    return progress


@router.post("/progress/complete", response_model=CourseProgress)
def complete_course(
    employee_id: str,
    employee_name: str,
    declaration: CourseCompletionDeclaration,
    session: Session = Depends(get_session)
):
    """Mark a course as completed with self-declaration"""
    # Check if progress record exists
    query = select(CourseProgress).where(
        CourseProgress.employee_id == employee_id,
        CourseProgress.course_id == declaration.course_id
    )
    existing = session.exec(query).first()
    
    if existing:
        # Update existing record
        existing.status = "completed"
        existing.progress = 100
        existing.completed_at = datetime.now().isoformat()
        existing.declaration_confirmed = declaration.declaration_confirmed
        existing.declaration_timestamp = datetime.now().isoformat()
        if declaration.notes:
            existing.notes = declaration.notes
        session.add(existing)
        session.commit()
        session.refresh(existing)
        return existing
    else:
        raise HTTPException(
            status_code=404,
            detail="Course progress not found. Please start the course first."
        )


@router.put("/progress/{progress_id}", response_model=CourseProgress)
def update_course_progress(
    progress_id: str,
    progress_update: int,
    session: Session = Depends(get_session)
):
    """Update the progress percentage for a course"""
    progress_record = session.get(CourseProgress, progress_id)
    if not progress_record:
        raise HTTPException(status_code=404, detail="Progress record not found")
    
    progress_record.progress = min(max(progress_update, 0), 100)
    if progress_record.progress == 100:
        progress_record.status = "completed"
        progress_record.completed_at = datetime.now().isoformat()
    elif progress_record.progress > 0:
        progress_record.status = "in-progress"
    
    session.add(progress_record)
    session.commit()
    session.refresh(progress_record)
    return progress_record


@router.get("/stats/{employee_id}")
def get_learning_stats(
    employee_id: str,
    session: Session = Depends(get_session)
):
    """Get learning statistics for an employee"""
    query = select(CourseProgress).where(CourseProgress.employee_id == employee_id)
    all_progress = session.exec(query).all()
    
    total_courses = len(all_progress)
    completed_courses = len([p for p in all_progress if p.status == "completed"])
    in_progress_courses = len([p for p in all_progress if p.status == "in-progress"])
    pending_courses = len([p for p in all_progress if p.status == "pending"])
    
    overall_progress = 0
    if total_courses > 0:
        overall_progress = sum(p.progress for p in all_progress) // total_courses
    
    return {
        "total_courses": total_courses,
        "completed_courses": completed_courses,
        "in_progress_courses": in_progress_courses,
        "pending_courses": pending_courses,
        "overall_progress": overall_progress
    }
