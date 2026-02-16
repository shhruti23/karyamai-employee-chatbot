"""
Admin Routes - Full system access for administrators
"""
from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from email_validator import validate_email, EmailNotValidError
import re
from datetime import datetime
from sqlmodel import Session, select
import uuid

from schemas import (
    UserResponse,
    UserCreate,
    UserUpdate,
    EmployeeResponse,
    AdminDashboardStats,
)
from models.auth import User
from models.employee import Employee, PerformanceReview, Candidate, OnboardingChecklist
from models.finance import GLAccount, Expense, Invoice, Budget
from models.workstream import Project, Task
from database import get_session
from services.email_service import email_service
from auth import get_current_user, get_admin_only, get_admin_or_manager, create_access_token
from datetime import timedelta

router = APIRouter(prefix="/admin", tags=["Admin"])


def generate_id() -> str:
    return str(uuid.uuid4())[:8]


# ============== DASHBOARD STATS ==============

@router.get("/dashboard/stats", response_model=AdminDashboardStats)
async def get_admin_dashboard_stats(
    current_user: User = Depends(get_admin_only),
    session: Session = Depends(get_session)
):
    """Get comprehensive dashboard statistics for admin. Admin only."""
    
    # Count users by role
    all_users = session.exec(select(User)).all()
    total_users = len(all_users)
    admin_count = len([u for u in all_users if u.role == "admin"])
    manager_count = len([u for u in all_users if u.role == "manager"])
    employee_count = len([u for u in all_users if u.role == "employee"])
    
    # Count employees
    total_employees = len(session.exec(select(Employee)).all())
    
    # Count candidates
    all_candidates = session.exec(select(Candidate)).all()
    total_candidates = len(all_candidates)
    active_candidates = len([c for c in all_candidates if c.status not in ["hired", "rejected"]])
    
    # Count expenses
    all_expenses = session.exec(select(Expense)).all()
    pending_expenses = len([e for e in all_expenses if e.status == "Submitted"])
    total_expense_amount = sum(e.amount for e in all_expenses)
    
    # Count invoices
    all_invoices = session.exec(select(Invoice)).all()
    pending_invoices = len([i for i in all_invoices if i.status == "Pending"])
    overdue_invoices = len([i for i in all_invoices if i.status == "Overdue"])
    
    # Count projects and tasks
    total_projects = len(session.exec(select(Project)).all())
    all_tasks = session.exec(select(Task)).all()
    total_tasks = len(all_tasks)
    in_progress_tasks = len([t for t in all_tasks if t.status == "in-progress"])
    
    # Get GL accounts summary
    gl_accounts = session.exec(select(GLAccount)).all()
    total_assets = sum(a.balance for a in gl_accounts if a.type == "Asset")
    total_liabilities = sum(a.balance for a in gl_accounts if a.type == "Liability")
    
    return AdminDashboardStats(
        total_users=total_users,
        admin_count=admin_count,
        manager_count=manager_count,
        employee_count=employee_count,
        total_employees=total_employees,
        total_candidates=total_candidates,
        active_candidates=active_candidates,
        pending_expenses=pending_expenses,
        total_expense_amount=total_expense_amount,
        pending_invoices=pending_invoices,
        overdue_invoices=overdue_invoices,
        total_projects=total_projects,
        total_tasks=total_tasks,
        in_progress_tasks=in_progress_tasks,
        total_assets=total_assets,
        total_liabilities=total_liabilities
    )


# ============== USER MANAGEMENT ==============

@router.get("/users", response_model=List[UserResponse])
async def list_all_users(
    role: Optional[str] = Query(None, description="Filter by role"),
    department: Optional[str] = Query(None, description="Filter by department"),
    current_user: User = Depends(get_admin_only),
    session: Session = Depends(get_session)
):
    """List all users in the system. Admin only."""
    statement = select(User)
    
    if role:
        statement = statement.where(User.role == role)
    
    if department:
        statement = statement.where(User.department == department)
    
    users = session.exec(statement).all()
    return users


import secrets
import string

# ... imports ...

@router.post("/users", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def create_user(
    user_data: UserCreate,
    current_user: User = Depends(get_admin_only),
    session: Session = Depends(get_session)
):
    """Create a new user in the system. Admin only."""
    # Validate email explicitly(check domain mx record)
    try:
        # Check deliverability ensuring the domain can actually receive mail
        validate_email(user_data.email, check_deliverability=True)
    except EmailNotValidError as e:
        # Provide a user-friendly error message
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, 
            detail=f"Invalid email address: {str(e)}. Please provide a working email address."
        )
        
    # Validate phone explicitly
    if user_data.phone and not re.match(r'^\d{10}$', user_data.phone):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Phone number must be exactly 10 digits")

    # Check if email already exists
    existing = session.exec(select(User).where(User.email == user_data.email)).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email already exists"
        )
    
    # Generate secure password
    alphabet = string.ascii_letters + string.digits
    while True:
        password = ''.join(secrets.choice(alphabet) for i in range(12))
        if (any(c.islower() for c in password)
                and any(c.isupper() for c in password)
                and sum(c.isdigit() for c in password) >= 3):
            break

    new_user = User(
        id=generate_id(),
        name=user_data.name,
        email=user_data.email,
        role=user_data.role,
        department=user_data.department,
        position=user_data.position,
        avatar=user_data.avatar or f"https://ui-avatars.com/api/?name={user_data.name.replace(' ', '+')}&background=random",
        phone=user_data.phone,
        password=password.upper()  # Store password uppercase for case-insensitive matching
    )
    
    session.add(new_user)
    session.commit()
    session.refresh(new_user)
    
    # Also create corresponding employee record
    new_employee = Employee(
        id=new_user.id,
        name=new_user.name,
        email=new_user.email,
        role=new_user.position or new_user.role,
        department=new_user.department,
        position=new_user.position,
        avatar=new_user.avatar,
        manager_id=user_data.manager_id,
        phone=user_data.phone
    )
    
    session.add(new_employee)
    session.commit()

    # --- EMAIL NOTIFICATIONS ---
    
    # 1. Send Welcome Email to User with Password
    try:
        await email_service.send_welcome_email(new_user.email, new_user.name, password)
    except Exception as e:
        print(f"Error sending welcome email: {e}")

    # 2. Send Notification to Manager (if assigned)
    if user_data.manager_id:
        try:
            manager = session.get(User, user_data.manager_id)
            if manager and manager.email:
                await email_service.send_manager_notification(
                    manager.email, 
                    manager.name, 
                    new_user.name, 
                    new_user.role
                )
        except Exception as e:
            print(f"Error sending manager notification: {e}")

    # 3. Send Notification to HR
    try:
        # Find an HR Manager to notify
        hr_manager = session.exec(select(User).where(User.department == "HR" and User.role == "manager")).first()
        hr_email_to_notify = hr_manager.email if hr_manager else "hrmanager@deepsoft.io" # Fallback
        
        await email_service.send_hr_notification(
            hr_email_to_notify,
            new_user.name,
            new_user.role,
            new_user.department
        )
    except Exception as e:
        print(f"Error sending HR notification: {e}")
    
    return new_user


@router.get("/users/{user_id}", response_model=UserResponse)
async def get_user(
    user_id: str,
    current_user: User = Depends(get_admin_only),
    session: Session = Depends(get_session)
):
    """Get a specific user by ID. Admin only."""
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user


@router.put("/users/{user_id}", response_model=UserResponse)
async def update_user(
    user_id: str,
    user_update: UserUpdate,
    current_user: User = Depends(get_admin_only),
    session: Session = Depends(get_session)
):
    """Update a user's details. Admin only."""
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Validate email if provided
    if user_update.email:
        try:
            validate_email(user_update.email, check_deliverability=True)
        except EmailNotValidError as e:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST, 
                detail=f"Invalid email address: {str(e)}"
            )
            
    # Validate phone if provided
    if user_update.phone and not re.match(r'^\d{10}$', user_update.phone):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Phone number must be exactly 10 digits")

    update_data = user_update.model_dump(exclude_unset=True)
    
    # Handle password separately (uppercase it)
    if "password" in update_data and update_data["password"]:
        update_data["password"] = update_data["password"].upper()
    
    for key, value in update_data.items():
        setattr(user, key, value)
    
    session.add(user)
    session.commit()
    session.refresh(user)
    
    # Also update corresponding employee if exists
    employee = session.get(Employee, user_id)
    if employee:
        if "name" in update_data:
            employee.name = update_data["name"]
        if "email" in update_data:
            employee.email = update_data["email"]
        if "department" in update_data:
            employee.department = update_data["department"]
        if "position" in update_data:
            employee.position = update_data["position"]
        if "avatar" in update_data:
            employee.avatar = update_data["avatar"]
        if "manager_id" in update_data:
            employee.manager_id = update_data["manager_id"]
        if "phone" in update_data:
            employee.phone = update_data["phone"]
        session.add(employee)
        session.commit()
    
    return user


@router.delete("/users/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(
    user_id: str,
    current_user: User = Depends(get_admin_only),
    session: Session = Depends(get_session)
):
    """Delete a user from the system. Admin only."""
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Prevent deleting self
    if user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot delete your own account"
        )
    
    # Also delete corresponding employee if exists
    employee = session.get(Employee, user_id)
    if employee:
        session.delete(employee)
    
    session.delete(user)
    session.commit()


# ============== SYSTEM OVERVIEW ==============

@router.get("/overview/departments")
async def get_departments_overview(
    current_user: User = Depends(get_admin_only),
    session: Session = Depends(get_session)
):
    """Get overview of all departments. Admin only."""
    all_users = session.exec(select(User)).all()
    all_employees = session.exec(select(Employee)).all()
    
    # Group by department
    departments = {}
    for user in all_users:
        dept = user.department
        if dept not in departments:
            departments[dept] = {"name": dept, "user_count": 0, "manager_count": 0, "employee_count": 0}
        departments[dept]["user_count"] += 1
        if user.role == "manager":
            departments[dept]["manager_count"] += 1
        elif user.role == "employee":
            departments[dept]["employee_count"] += 1
    
    return list(departments.values())


@router.get("/overview/activity")
async def get_recent_activity(
    limit: int = Query(20, description="Number of activities to return"),
    current_user: User = Depends(get_admin_only),
    session: Session = Depends(get_session)
):
    """Get recent system activity. Admin only."""
    # For now, return a mock activity feed
    # In production, this would come from an activity log table
    activities = [
        {"type": "user_login", "user": "Sarah Connor", "timestamp": datetime.now().isoformat(), "description": "Logged in"},
        {"type": "expense_submitted", "user": "Alex Chen", "timestamp": datetime.now().isoformat(), "description": "Submitted expense for $450"},
        {"type": "job_posted", "user": "Emily Blunt", "timestamp": datetime.now().isoformat(), "description": "Posted new job: Senior Developer"},
        {"type": "task_completed", "user": "Maria Garcia", "timestamp": datetime.now().isoformat(), "description": "Completed task KAR-102"},
    ]
    return activities[:limit]


# ============== BULK OPERATIONS ==============

@router.post("/users/bulk-create")
async def bulk_create_users(
    users_data: List[UserCreate],
    current_user: User = Depends(get_admin_only),
    session: Session = Depends(get_session)
):
    """Bulk create multiple users. Admin only."""
    created_users = []
    errors = []
    
    for user_data in users_data:
        try:
            # Check if email already exists
            existing = session.exec(select(User).where(User.email == user_data.email)).first()
            if existing:
                errors.append({"email": user_data.email, "error": "Already exists"})
                continue
            
            new_user = User(
                id=generate_id(),
                name=user_data.name,
                email=user_data.email,
                role=user_data.role,
                department=user_data.department,
                position=user_data.position,
                avatar=user_data.avatar or f"https://ui-avatars.com/api/?name={user_data.name.replace(' ', '+')}&background=random",
                password=user_data.password.upper()
            )
            session.add(new_user)
            created_users.append(user_data.email)
        except Exception as e:
            errors.append({"email": user_data.email, "error": str(e)})
    
    session.commit()
    
    return {
        "created": len(created_users),
        "created_emails": created_users,
        "errors": errors
    }


@router.delete("/users/bulk-delete")
async def bulk_delete_users(
    user_ids: List[str],
    current_user: User = Depends(get_admin_only),
    session: Session = Depends(get_session)
):
    """Bulk delete multiple users. Admin only."""
    deleted = []
    errors = []
    
    for user_id in user_ids:
        # Prevent deleting self
        if user_id == current_user.id:
            errors.append({"id": user_id, "error": "Cannot delete your own account"})
            continue
        
        user = session.get(User, user_id)
        if not user:
            errors.append({"id": user_id, "error": "User not found"})
            continue
        
        # Also delete corresponding employee
        employee = session.get(Employee, user_id)
        if employee:
            session.delete(employee)
        
        session.delete(user)
        deleted.append(user_id)
    
    session.commit()
    
    return {
        "deleted": len(deleted),
        "deleted_ids": deleted,
        "errors": errors
    }
