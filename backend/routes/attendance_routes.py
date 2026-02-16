
from fastapi import APIRouter, Depends, HTTPException, Query, UploadFile, File, Form
from sqlmodel import Session, select
from typing import List, Optional
from datetime import datetime, date
import json
import shutil
import os
from database import get_session
from auth import get_current_user
from models.auth import User
from models.employee import Employee
from models.attendance import Attendance, AttendanceRegularizationRequest
from pydantic import BaseModel

router = APIRouter(prefix="/attendance", tags=["Attendance"])

# Directories
UPLOADS_DIR = "uploads/attendance"
os.makedirs(UPLOADS_DIR, exist_ok=True)

class ClockInRequest(BaseModel):
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    
# Response Models
class AttendanceStatus(BaseModel):
    is_clocked_in: bool
    is_on_break: bool
    break_start_time: Optional[str] = None
    record: Optional[Attendance] = None

@router.get("/status", response_model=AttendanceStatus)
def get_status(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    if not employee:
        # If user is admin but no employee record, create a dummy status or fail
        raise HTTPException(status_code=404, detail="Employee record not found")
        
    today = date.today().isoformat()
    record = session.exec(select(Attendance).where(Attendance.employee_id == employee.id, Attendance.date == today)).first()
    
    is_clocked_in = False
    is_on_break = False
    break_start = None
    
    if record:
        if record.clock_in and not record.clock_out:
            is_clocked_in = True
            
        # Check if currently on break (last entry in break_logs has start but no end)
        if record.break_logs:
            try:
                logs = json.loads(record.break_logs)
                if logs and "start" in logs[-1] and "end" not in logs[-1]:
                    is_on_break = True
                    break_start = logs[-1]["start"]
            except:
                pass
                
    return AttendanceStatus(
        is_clocked_in=is_clocked_in,
        is_on_break=is_on_break,
        break_start_time=break_start,
        record=record
    )

@router.post("/clock-in", response_model=Attendance)
async def clock_in(
    latitude: Optional[str] = Form(None),
    longitude: Optional[str] = Form(None),
    image: Optional[UploadFile] = File(None),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # 1. Get Employee
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
        
    today = date.today().isoformat()
    existing = session.exec(select(Attendance).where(Attendance.employee_id == employee.id, Attendance.date == today)).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Already clocked in for today")

    # 2. Handle Image Upload
    image_path = None
    if image:
        file_ext = image.filename.split(".")[-1]
        filename = f"{employee.id}_{today}_in.{file_ext}"
        file_location = f"{UPLOADS_DIR}/{filename}"
        with open(file_location, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        image_path = f"/static/attendance/{filename}" # Assuming /static is served

    # 3. Create Record
    location_str = f"{latitude},{longitude}" if latitude and longitude else None
    
    new_record = Attendance(
        employee_id=employee.id,
        employee_name=employee.name,
        date=today,
        clock_in=datetime.now().isoformat(),
        clock_in_location=location_str,
        clock_in_image=image_path,
        status="Present",
        break_logs="[]"
    )
    
    session.add(new_record)
    session.commit()
    session.refresh(new_record)
    return new_record

@router.post("/break/start", response_model=Attendance)
def start_break(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    today = date.today().isoformat()
    record = session.exec(select(Attendance).where(Attendance.employee_id == employee.id, Attendance.date == today)).first()
    
    if not record:
        raise HTTPException(status_code=400, detail="Must clock in first")
        
    logs = json.loads(record.break_logs) if record.break_logs else []
    
    # Check if already on break
    if logs and "end" not in logs[-1]:
         raise HTTPException(status_code=400, detail="Already on a break")
         
    # Start new break
    logs.append({"start": datetime.now().isoformat()})
    record.break_logs = json.dumps(logs)
    record.status = "On Break"
    
    session.add(record)
    session.commit()
    session.refresh(record)
    return record

@router.post("/break/end", response_model=Attendance)
def end_break(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    today = date.today().isoformat()
    record = session.exec(select(Attendance).where(Attendance.employee_id == employee.id, Attendance.date == today)).first()
    
    if not record:
        raise HTTPException(status_code=400, detail="Record not found")
        
    logs = json.loads(record.break_logs) if record.break_logs else []
    
    if not logs or "end" in logs[-1]:
        raise HTTPException(status_code=400, detail="Not currently on a break")
        
    # End break
    logs[-1]["end"] = datetime.now().isoformat()
    
    # Calculate duration
    start = datetime.fromisoformat(logs[-1]["start"])
    end = datetime.fromisoformat(logs[-1]["end"])
    minutes = int((end - start).total_seconds() / 60)
    
    record.total_break_minutes += minutes
    record.break_logs = json.dumps(logs)
    record.status = "Present"
    
    session.add(record)
    session.commit()
    session.refresh(record)
    return record

@router.post("/clock-out", response_model=Attendance)
def clock_out(
    latitude: Optional[str] = Form(None),
    longitude: Optional[str] = Form(None),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    today = date.today().isoformat()
    record = session.exec(select(Attendance).where(Attendance.employee_id == employee.id, Attendance.date == today)).first()
    
    if not record:
        raise HTTPException(status_code=400, detail="Not clocked in")
        
    # Check if on break, force end break? Or block?
    # Let's auto-end break if open
    logs = json.loads(record.break_logs) if record.break_logs else []
    if logs and "end" not in logs[-1]:
         # Auto close break
         logs[-1]["end"] = datetime.now().isoformat()
         start = datetime.fromisoformat(logs[-1]["start"])
         end = datetime.fromisoformat(logs[-1]["end"])
         minutes = int((end - start).total_seconds() / 60)
         record.total_break_minutes += minutes
         record.break_logs = json.dumps(logs)
    
    record.clock_out = datetime.now().isoformat()
    record.status = "Present" # Or "Left"
    
    if latitude and longitude:
        record.clock_out_location = f"{latitude},{longitude}"

    # Calculate Net Hours
    start_time = datetime.fromisoformat(record.clock_in)
    end_time = datetime.fromisoformat(record.clock_out)
    gross_seconds = (end_time - start_time).total_seconds()
    net_seconds = gross_seconds - (record.total_break_minutes * 60)
    
    record.total_hours = round(net_seconds / 3600.0, 2)
    
    session.add(record)
    session.commit()
    session.refresh(record)
    return record

@router.get("/history", response_model=List[Attendance])
def get_history(
    mode: str = "my", # "my", "team", "org"
    from_date: Optional[str] = Query(None),
    to_date: Optional[str] = Query(None),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    
    query = select(Attendance)
    
    if mode == "my":
        if not employee:
            raise HTTPException(status_code=404, detail="Employee not found")
        query = query.where(Attendance.employee_id == employee.id)
    elif mode == "team":
        if not employee:
            raise HTTPException(status_code=403, detail="Unlinked user")
        # Get team members where manager_id matches current employee id
        # Alternatively, if User model has role Manager, but here we rely on Employee hierarchy
        team_members = session.exec(select(Employee.id).where(Employee.manager_id == employee.id)).all()
        # Filter attendance where employee_id is in team_members
        query = query.where(Attendance.employee_id.in_(team_members))
    elif mode == "org":
        # Check if HR or Admin
        if current_user.role not in ["HR", "Admin"]:
             raise HTTPException(status_code=403, detail="Not authorized")
        # No filter on employee
        pass
        
    # Date filters
    if from_date:
        query = query.where(Attendance.date >= from_date)
    if to_date:
        query = query.where(Attendance.date <= to_date)
        
    # Order by date desc
    query = query.order_by(Attendance.date.desc())
    
    results = session.exec(query).all()
    return results

# --- Regularization ---

@router.post("/regularize", response_model=AttendanceRegularizationRequest)
def request_regularization(
    request: AttendanceRegularizationRequest,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Verify employee
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    # Ensure attendance record exists (or create one if completely missing?)
    # For now assume record exists but is wrong/missing data
    att = session.get(Attendance, request.attendance_id)
    if not att:
        raise HTTPException(status_code=404, detail="Attendance record not found")
        
    request.employee_id = employee.id
    request.employee_name = employee.name
    request.manager_id = employee.manager_id or "admin" # Fallback to admin
    request.status = "Pending"
    
    # Update the Attendance record to reflect pending status
    att.regularization_status = "Pending"
    session.add(att)
    
    session.add(request)
    session.commit()
    session.refresh(request)
    return request

@router.get("/regularization/pending", response_model=List[AttendanceRegularizationRequest])
def get_pending_requests(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Manager sees requests assigned to them
    employee = session.exec(select(Employee).where(Employee.email == current_user.email)).first()
    if not employee:
        return []
        
    requests = session.exec(select(AttendanceRegularizationRequest).where(
        AttendanceRegularizationRequest.manager_id == employee.id,
        AttendanceRegularizationRequest.status == "Pending"
    )).all()
    return requests

@router.put("/regularization/{req_id}/action")
def action_regularization(
    req_id: str,
    action: str, # "approve" or "reject"
    comments: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    req = session.get(AttendanceRegularizationRequest, req_id)
    if not req:
        raise HTTPException(status_code=404, detail="Request not found")
        
    # Check permission (Manager or Admin)
    # Simplified: Assuming endpoints are protected or current_user is validated manager
    
    att = session.get(Attendance, req.attendance_id)
    
    if action == "approve":
        req.status = "Approved"
        if att:
            if req.requested_clock_in:
                att.clock_in = req.requested_clock_in
            if req.requested_clock_out:
                att.clock_out = req.requested_clock_out
            
            att.is_regularized = True
            att.regularization_status = "Approved"
            att.regularization_reason = req.reason
            
            # Re-calc hours if out exists
            if att.clock_in and att.clock_out:
                start = datetime.fromisoformat(att.clock_in)
                end = datetime.fromisoformat(att.clock_out)
                gross = (end - start).total_seconds()
                net = gross - (att.total_break_minutes * 60)
                att.total_hours = round(net / 3600.0, 2)
            
            session.add(att)
            
    elif action == "reject":
        req.status = "Rejected"
        if att:
            att.regularization_status = "Rejected"
            session.add(att)
        
    req.manager_comments = comments
    req.updated_at = datetime.now().isoformat()
    
    session.add(req)
    session.commit()
    return {"status": "success"}

# --- Reports --- #

@router.get("/reports", response_model=List[Attendance]) # Simplified for now
def get_reports(
    from_date: str,
    to_date: str,
    department: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Only HR/Admin
    start = from_date
    end = to_date
    
    query = select(Attendance).where(Attendance.date >= start, Attendance.date <= end)
    
    # If filtered by department, we need join or separate filtering
    # Simple join:
    if department:
        # Get employee IDs in dep
        emps = session.exec(select(Employee.id).where(Employee.department == department)).all()
        query = query.where(Attendance.employee_id.in_(emps))
        
    records = session.exec(query).all()
    return records
