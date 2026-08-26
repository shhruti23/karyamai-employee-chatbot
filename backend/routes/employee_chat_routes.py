"""
Employee Assistant Chat Routes (Authenticated)
"""
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlmodel import Session
from datetime import datetime

from database import get_session
from auth import get_current_user
from models.auth import User
from services.employee_assistant_service import employee_assistant_service

router = APIRouter(prefix="/employee/chat", tags=["Employee Assistant"])

class EmployeeChatRequest(BaseModel):
    message: str = Field(..., min_length=1, description="Employee prompt or inquiry")

class EmployeeChatResponse(BaseModel):
    response: str
    employee_id: str
    employee_name: str
    timestamp: str

@router.post("", response_model=EmployeeChatResponse)
async def chat_with_employee_assistant(
    request: EmployeeChatRequest,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Authenticated chat endpoint for Karya Employee Assistant.
    Synthesizes employee DB records (leaves, attendance, tasks) with RAG company policies.
    """
    if not request.message.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Chat message cannot be empty."
        )

    try:
        reply = employee_assistant_service.generate_response(
            session=session,
            employee_id=current_user.id,
            user_query=request.message
        )

        return EmployeeChatResponse(
            response=reply,
            employee_id=current_user.id,
            employee_name=current_user.name,
            timestamp=datetime.utcnow().isoformat()
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error processing assistant request: {str(e)}"
        )