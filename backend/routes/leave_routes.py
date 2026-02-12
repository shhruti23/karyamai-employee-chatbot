
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select, or_
from typing import List, Optional
from datetime import datetime
from database import get_session
from auth import get_current_user
from models.auth import User
from models.employee import Employee
from models.leave import LeaveRequest
from pydantic import BaseModel

router = APIRouter()

class LeaveCreate(BaseModel):
    start_date: str
    end_date: str
    leave_type: str
    reason: Optional[str] = None

@router.post("/leaves", response_model=LeaveRequest)
def create_leave_request(
    request: LeaveCreate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Find employee record
    statement = select(Employee).where(Employee.email == current_user.email)
    employee = session.exec(statement).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee record not found for this user")

    # If no manager is assigned, we can either auto-approve or leave pending with no manager.
    # We'll leave it pending.
    manager_id = employee.manager_id

    leave = LeaveRequest(
        employee_id=employee.id,
        employee_name=employee.name,
        manager_id=manager_id,
        start_date=request.start_date,
        end_date=request.end_date,
        leave_type=request.leave_type,
        reason=request.reason,
        status="pending"
    )
    session.add(leave)
    session.commit()
    session.refresh(leave)
    return leave

@router.get("/leaves", response_model=List[LeaveRequest])
def get_my_leaves(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    statement = select(Employee).where(Employee.email == current_user.email)
    employee = session.exec(statement).first()
    if not employee:
        return []
        
    statement = select(LeaveRequest).where(LeaveRequest.employee_id == employee.id).order_by(LeaveRequest.created_at.desc())
    return session.exec(statement).all()

@router.get("/leaves/team", response_model=List[LeaveRequest])
def get_team_leaves(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Find employee record for current user (the manager)
    statement = select(Employee).where(Employee.email == current_user.email)
    manager = session.exec(statement).first()
    if not manager:
        return []
        
    # Find employees reporting to this manager (Dynamic Check)
    subordinates = session.exec(select(Employee).where(Employee.manager_id == manager.id)).all()
    subordinate_ids = [e.id for e in subordinates]
    
    # Return leaves where:
    # 1. The request was explicitly assigned to this manager (legacy/snapshot)
    # OR
    # 2. The employee CURRENTLY reports to this manager (dynamic)
    
    conditions = [LeaveRequest.manager_id == manager.id]
    if subordinate_ids:
        conditions.append(LeaveRequest.employee_id.in_(subordinate_ids))
        
    statement = select(LeaveRequest).where(or_(*conditions)).order_by(LeaveRequest.created_at.desc())
    return session.exec(statement).all()

@router.put("/leaves/{leave_id}/approve", response_model=LeaveRequest)
def approve_leave(
    leave_id: str,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    leave = session.get(LeaveRequest, leave_id)
    if not leave:
        raise HTTPException(status_code=404, detail="Request not found")
        
    # Check if current user is the manager
    statement = select(Employee).where(Employee.email == current_user.email)
    manager = session.exec(statement).first()
    
    # Check dynamic relationship
    leave_employee = session.get(Employee, leave.employee_id)
    is_direct_manager = False
    if manager and leave_employee:
        is_direct_manager = leave_employee.manager_id == manager.id
    
    is_assigned_manager = manager and leave.manager_id == manager.id
    
    # Allow Manager OR HR to approve
    is_manager = is_direct_manager or is_assigned_manager
    is_hr = current_user.department == "HR" or current_user.role == "hr" or current_user.role == "admin"
    
    if not (is_manager or is_hr):
         raise HTTPException(status_code=403, detail="Not authorized to approve this leave")

    leave.status = "approved"
    leave.approved_by = manager.name if manager else current_user.name
    leave.approved_at = datetime.now().isoformat()
    
    session.add(leave)
    session.commit()
    session.refresh(leave)
    return leave

@router.put("/leaves/{leave_id}/reject", response_model=LeaveRequest)
def reject_leave(
    leave_id: str,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    leave = session.get(LeaveRequest, leave_id)
    if not leave:
        raise HTTPException(status_code=404, detail="Request not found")
        
    statement = select(Employee).where(Employee.email == current_user.email)
    manager = session.exec(statement).first()
    
    # Check dynamic relationship
    leave_employee = session.get(Employee, leave.employee_id)
    is_direct_manager = False
    if manager and leave_employee:
        is_direct_manager = leave_employee.manager_id == manager.id
        
    is_assigned_manager = manager and leave.manager_id == manager.id
    
    is_manager = is_direct_manager or is_assigned_manager
    is_hr = current_user.department == "HR" or current_user.role == "hr" or current_user.role == "admin"
    
    if not (is_manager or is_hr):
         raise HTTPException(status_code=403, detail="Not authorized")

    leave.status = "rejected"
    session.add(leave)
    session.commit()
    session.refresh(leave)
    return leave

@router.get("/leaves/hr/all", response_model=List[LeaveRequest])
def get_all_leaves_hr(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    if current_user.department != 'HR' and current_user.role != 'hr' and current_user.role != 'admin':
         raise HTTPException(status_code=403, detail="HR access only")
         
    statement = select(LeaveRequest).order_by(LeaveRequest.created_at.desc())
    return session.exec(statement).all()
