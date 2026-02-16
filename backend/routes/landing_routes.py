from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from fastapi.responses import FileResponse
from sqlmodel import Session
from database import get_session
from models.interested_people import InterestedPerson
from pydantic import BaseModel
from datetime import datetime
import openpyxl
import os
from services.email_service import email_service


router = APIRouter(prefix="/landing", tags=["Landing Page"])

class InterestSubmission(BaseModel):
    name: str
    phone_number: str
    email: str
    org_strength: str
    why_need_software: str
    primary_challenge: str  # Important Question 1
    role: str               # Important Question 2

EXCEL_FILE = "interested_people.xlsx"

def append_to_excel(data: dict):
    try:
        file_exists = os.path.isfile(EXCEL_FILE)
        if file_exists:
            wb = openpyxl.load_workbook(EXCEL_FILE)
            ws = wb.active
        else:
            wb = openpyxl.Workbook()
            ws = wb.active
            # Create headers
            headers = ["ID", "Name", "Phone", "Email", "Org Strength", "Reason", "Primary Challenge", "Role", "Created At"]
            ws.append(headers)
        
        row = [
            data.get("id", ""),
            data.get("name", ""),
            data.get("phone_number", ""),
            data.get("email", ""),
            data.get("org_strength", ""),
            data.get("why_need_software", ""),
            data.get("primary_challenge", ""),
            data.get("role", ""),
            data.get("created_at", datetime.now()).strftime("%Y-%m-%d %H:%M:%S") if isinstance(data.get("created_at"), datetime) else str(data.get("created_at"))
        ]
        ws.append(row)
        wb.save(EXCEL_FILE)
    except Exception as e:
        print(f"Error appending to Excel: {e}")

@router.post("/submit-interest", response_model=InterestedPerson)
async def submit_interest(
    submission: InterestSubmission, 
    background_tasks: BackgroundTasks, 
    session: Session = Depends(get_session)
):
    # Create DB entry
    person = InterestedPerson(
        name=submission.name,
        phone_number=submission.phone_number,
        email=submission.email,
        org_strength=submission.org_strength,
        why_need_software=submission.why_need_software,
        primary_challenge=submission.primary_challenge,
        role=submission.role,
        created_at=datetime.utcnow()
    )
    session.add(person)
    session.commit()
    session.refresh(person)
    
    # Append to Excel
    # Use model_dump() if pydantic v2, dict() if v1. SQLModel usually supports dict()
    data = person.dict() if hasattr(person, "dict") else person.model_dump()
    append_to_excel(data)

    # Send confirmation email in background
    background_tasks.add_task(email_service.send_confirmation_email, [submission.email], submission.name)
    background_tasks.add_task(email_service.send_sales_notification, name=submission.name, email=submission.email, phone=submission.phone_number)

    return person

@router.get("/interested-people")
def get_interested_people(password: str):
    if password != "abc123":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    if not os.path.exists(EXCEL_FILE):
        return []
    
    wb = openpyxl.load_workbook(EXCEL_FILE)
    ws = wb.active
    data = []
    # Ensure headers are strings to avoid issues
    headers = [str(cell.value) for cell in ws[1]]
    for row in ws.iter_rows(min_row=2, values_only=True):
        data.append(dict(zip(headers, row)))
    return data

@router.get("/interested-people/download")
def download_interested_people(password: str):
    if password != "abc123":
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    if not os.path.exists(EXCEL_FILE):
        raise HTTPException(status_code=404, detail="File not found")
        
    return FileResponse(EXCEL_FILE, media_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', filename="interested_people.xlsx")

