"""
Employee Routes
"""
from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from sqlmodel import Session, select

from schemas import (
    EmployeeCreate,
    EmployeeUpdate,
    EmployeeResponse,
    EmployeeStats
)
from models.employee import Employee
from models.auth import User
from database import get_session
from auth import get_current_user, get_current_manager
from mock_data import generate_id

router = APIRouter(prefix="/employees", tags=["Employees"])


@router.get("", response_model=List[EmployeeResponse])
async def list_employees(
    department: Optional[str] = Query(None, description="Filter by department"),
    role: Optional[str] = Query(None, description="Filter by role"),
    status_filter: Optional[str] = Query(None, alias="status", description="Filter by status"),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List all employees with optional filters."""
    statement = select(Employee)
    
    if department:
        statement = statement.where(Employee.department == department)
    
    if role:
        statement = statement.where(Employee.role == role)
    
    if status_filter:
        statement = statement.where(Employee.status == status_filter)
        
    employees = session.exec(statement).all()
    return employees


@router.post("", response_model=EmployeeResponse, status_code=status.HTTP_201_CREATED)
async def create_employee(
    employee: EmployeeCreate,
    current_user: User = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Create a new employee profile. Managers only."""
    new_employee = Employee(
        id=generate_id(),
        **employee.model_dump()
    )
    session.add(new_employee)
    session.commit()
    session.refresh(new_employee)
    return new_employee


@router.get("/{employee_id}", response_model=EmployeeResponse)
async def get_employee(
    employee_id: str,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get detailed profile of a specific employee."""
    employee = session.get(Employee, employee_id)
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found"
        )
    return employee


@router.put("/{employee_id}", response_model=EmployeeResponse)
async def update_employee(
    employee_id: str,
    employee_update: EmployeeUpdate,
    current_user: User = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Update employee details. Managers only."""
    employee = session.get(Employee, employee_id)
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found"
        )
    
    update_data = employee_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(employee, key, value)
        
    session.add(employee)
    session.commit()
    session.refresh(employee)
    return employee


@router.delete("/{employee_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_employee(
    employee_id: str,
    current_user: User = Depends(get_current_manager),
    session: Session = Depends(get_session)
):
    """Terminate/Archive employee. Managers only."""
    employee = session.get(Employee, employee_id)
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found"
        )
    
    session.delete(employee)
    session.commit()


@router.get("/{employee_id}/stats", response_model=EmployeeStats)
async def get_employee_stats(
    employee_id: str,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get employee specific stats (attendance, performance)."""
    employee = session.get(Employee, employee_id)
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found"
        )
        
    return EmployeeStats(
        attendance_percentage=employee.attendance_percentage,
        performance_score=4.2,  # Mock score still, or we could fetch from PerformanceReviews table
        tasks_completed=12,
        tasks_in_progress=employee.active_tasks,
        logged_hours=employee.logged_hours
    )
