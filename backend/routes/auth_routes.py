"""
Authentication Routes
"""
from fastapi import APIRouter, HTTPException, status, Depends
from datetime import timedelta
from sqlmodel import Session

from schemas import LoginRequest, TokenResponse, UserResponse
from models.auth import User
from database import get_session
from auth import (
    authenticate_user,
    create_access_token,
    get_current_user,
)
from config import ACCESS_TOKEN_EXPIRE_MINUTES

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/login", response_model=TokenResponse)
async def login(request: LoginRequest, session: Session = Depends(get_session)):
    """
    Authenticate user and return JWT token.
    Uses password codes (AM1, AE1, etc.) for demo.
    """
    user = authenticate_user(session, request.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid password. Please try again.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(
        data={"sub": user.id},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        user=user
    )


@router.post("/logout")
async def logout(current_user: User = Depends(get_current_user)):
    """
    Logout current user. 
    In a real app, this would invalidate the token.
    """
    return {"message": "Successfully logged out"}


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_user)):
    """Get current logged-in user details."""
    return current_user


@router.post("/refresh", response_model=TokenResponse)
async def refresh_token(current_user: User = Depends(get_current_user)):
    """Refresh access token."""
    access_token = create_access_token(
        data={"sub": current_user.id},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        user=current_user
    )


@router.post("/password-reset")
async def request_password_reset(email: str):
    """
    Request password reset.
    In a real app, this would send an email.
    """
    # For demo, just return success
    return {"message": "If the email exists, a password reset link has been sent."}
