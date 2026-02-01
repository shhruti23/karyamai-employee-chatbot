"""
Notification Routes - CRUD for user notifications
"""
from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
import uuid
from datetime import datetime
from sqlmodel import Session, select

from database import get_session
from models.notification import Notification
from auth import get_current_user
from pydantic import BaseModel


router = APIRouter(prefix="/notifications", tags=["Notifications"])


def generate_id() -> str:
    return str(uuid.uuid4())


# ============== SCHEMAS ==============

class NotificationCreate(BaseModel):
    user_id: str
    title: str
    message: str
    type: str = "info"
    reference_type: Optional[str] = None
    reference_id: Optional[str] = None


class NotificationResponse(BaseModel):
    id: str
    user_id: str
    title: str
    message: str
    type: str
    reference_type: Optional[str] = None
    reference_id: Optional[str] = None
    is_read: bool
    created_at: str

    class Config:
        from_attributes = True


class NotificationUpdate(BaseModel):
    is_read: Optional[bool] = None


# ============== ROUTES ==============

@router.get("", response_model=List[NotificationResponse])
async def list_notifications(
    unread_only: bool = Query(False, description="Filter to only unread notifications"),
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """List notifications for the current user."""
    try:
        print(f"Fetching notifications for user: {current_user.id}")
        query = select(Notification).where(Notification.user_id == current_user.id)
        
        if unread_only:
            query = query.where(Notification.is_read == False)
        
        # Order by most recent first
        query = query.order_by(Notification.created_at.desc())
        
        notifications = session.exec(query).all()
        print(f"Found {len(notifications)} notifications")
        return notifications
    except Exception as e:
        print(f"Error listing notifications: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/unread-count")
async def get_unread_count(
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Get count of unread notifications for the current user."""
    query = select(Notification).where(
        Notification.user_id == current_user.id,
        Notification.is_read == False
    )
    notifications = session.exec(query).all()
    return {"count": len(notifications)}


@router.put("/{notification_id}/read", response_model=NotificationResponse)
async def mark_notification_read(
    notification_id: str,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Mark a notification as read."""
    notification = session.get(Notification, notification_id)
    if not notification:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notification not found")
    
    if notification.user_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    
    notification.is_read = True
    session.add(notification)
    session.commit()
    session.refresh(notification)
    return notification


@router.put("/mark-all-read")
async def mark_all_read(
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Mark all notifications as read for the current user."""
    query = select(Notification).where(
        Notification.user_id == current_user.id,
        Notification.is_read == False
    )
    notifications = session.exec(query).all()
    
    for notification in notifications:
        notification.is_read = True
        session.add(notification)
    
    session.commit()
    return {"message": f"Marked {len(notifications)} notifications as read"}


@router.delete("/{notification_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_notification(
    notification_id: str,
    current_user: dict = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Delete a notification."""
    notification = session.get(Notification, notification_id)
    if not notification:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notification not found")
    
    if notification.user_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    
    session.delete(notification)
    session.commit()
    return


# ============== HELPER FUNCTION FOR CREATING NOTIFICATIONS ==============

def create_notification(
    session: Session,
    user_id: str,
    title: str,
    message: str,
    notification_type: str = "info",
    reference_type: Optional[str] = None,
    reference_id: Optional[str] = None
) -> Notification:
    """Helper function to create a notification."""
    notification = Notification(
        id=generate_id(),
        user_id=user_id,
        title=title,
        message=message,
        type=notification_type,
        reference_type=reference_type,
        reference_id=reference_id,
        is_read=False,
        created_at=datetime.now().isoformat()
    )
    session.add(notification)
    return notification
