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
@router.get("/org-tree", response_model=Optional[dict])
async def get_org_tree(
    department: str = Query(..., description="Department to get tree for"),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get organization tree for a department."""
    # Fetch all employees in the department
    employees = session.exec(select(Employee).where(Employee.department == department)).all()
    
    if not employees:
        return None
    
    # Build nodes map
    nodes = {}
    for emp in employees:
        color = "bg-gradient-to-br from-blue-400 to-blue-600" # Default
        if "Manager" in emp.role or "Lead" in emp.role:
            color = "bg-gradient-to-br from-purple-400 to-purple-600"
        if "Chief" in emp.role or "Director" in emp.role:
            color = "bg-gradient-to-br from-amber-400 to-amber-600"
            
        nodes[emp.id] = {
            "id": emp.id,
            "name": emp.name,
            "role": emp.position or emp.role,
            "department": emp.department,
            "email": emp.email,
            "phone": emp.phone or "",
            "avatar": emp.avatar or f"https://ui-avatars.com/api/?name={emp.name.replace(' ', '+')}&background=random",
            "ringColor": color,
            "children": []
        }
    
    # helper to find ring color based on role/level (optional polish)
    
    # Build hierarchy
    roots = []
    # Use a set of processed child IDs to avoid circularity (simple check)
    processed_children = set()
    
    for emp in employees:
        current_node = nodes[emp.id]
        
        # Check if has manager and manager exists in this department list
        if emp.manager_id and emp.manager_id in nodes:
            parent = nodes[emp.manager_id]
            parent["children"].append(current_node)
            processed_children.add(emp.id)
        else:
            # If no manager or manager in another department, treat as root for this view
            continue

    # Identify actual roots (those not processed as children)
    for emp_id, node in nodes.items():
        if emp_id not in processed_children:
            roots.append(node)
            
    # For the frontend which expects a SINGLE root node for the department
    # We need to find the "Department Head" or create a fake root if multiple roots exist
    if len(roots) == 1:
        return roots[0]
    elif len(roots) > 1:
        # Create a virtual department root
        return {
            "id": "dept_root",
            "name": f"{department} Department",
            "role": "Directory",
            "department": department,
            "email": "",
            "phone": "",
            "avatar": "",
            "ringColor": "bg-gradient-to-br from-gray-400 to-gray-600",
            "children": roots
        }
    elif nodes: # Circular or weird case, just return first node
         return list(nodes.values())[0]

    return None
