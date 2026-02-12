
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session, select
from typing import List, Optional
from datetime import datetime, date
from database import get_session
from auth import get_current_user
from models.auth import User
from models.employee import Employee
from models.attendance import Attendance
from pydantic import BaseModel

router = APIRouter(prefix="/attendance", tags=["Attendance"])

class AttendanceStatus(BaseModel):
    is_clocked_in: bool
    record: Optional[Attendance] = None

@router.get("/status", response_model=AttendanceStatus)
def get_status(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
        
    today = date.today().isoformat()
    record = session.exec(select(Attendance).where(Attendance.employee_id == employee.id, Attendance.date == today)).first()
    
    return AttendanceStatus(
        is_clocked_in=record is not None and record.clock_out is None,
        record=record
    )

@router.post("/clock-in", response_model=Attendance)
def clock_in(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
        
    today = date.today().isoformat()
    existing = session.exec(select(Attendance).where(Attendance.employee_id == employee.id, Attendance.date == today)).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Already clocked in for today")
        
    new_record = Attendance(
        employee_id=employee.id,
        employee_name=employee.name,
        date=today,
        clock_in=datetime.now().isoformat(),
        status="Present"
    )
    
    session.add(new_record)
    session.commit()
    session.refresh(new_record)
    return new_record

@router.post("/clock-out", response_model=Attendance)
def clock_out(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
        
    today = date.today().isoformat()
    record = session.exec(select(Attendance).where(Attendance.employee_id == employee.id, Attendance.date == today)).first()
    
    if not record:
        raise HTTPException(status_code=400, detail="No attendance record found for today. Please clock in first.")
        
    if record.clock_out:
        # Allow re-clock out? Or update? Let's update.
        pass
        
    record.clock_out = datetime.now().isoformat()
    
    # Calculate duration
    start = datetime.fromisoformat(record.clock_in)
    end = datetime.fromisoformat(record.clock_out)
    duration = (end - start).total_seconds() / 3600.0 # Hours
    record.total_hours = round(duration, 2)
    
    session.add(record)
    session.commit()
    session.refresh(record)
    return record

@router.get("/history", response_model=List[Attendance])
def get_history(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    if not employee:
        return []
        
    statement = select(Attendance).where(Attendance.employee_id == employee.id).order_by(Attendance.date.desc())
    return session.exec(statement).all()

@router.get("/team", response_model=List[Attendance])
def get_team_attendance(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # For Managers to see team status
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    if not employee:
        return []
        
    # Find employees reporting to this manager
    team_members = session.exec(select(Employee).where(Employee.manager_id == employee.id)).all()
    if not team_members:
        return []
        
    team_ids = [m.id for m in team_members]
    today = date.today().isoformat()
    
    # Get today's attendance for team
    records = session.exec(select(Attendance).where(Attendance.employee_id.in_(team_ids), Attendance.date == today)).all()
    return records

@router.get("/organization", response_model=List[Attendance])
def get_org_attendance(
    date_filter: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Check permissions
    if current_user.department != 'HR' and current_user.role not in ['admin', 'hr']:
         raise HTTPException(status_code=403, detail="Not authorized")

    query_date = date_filter if date_filter else date.today().isoformat()
    
    records = session.exec(select(Attendance).where(Attendance.date == query_date)).all()
    return records
