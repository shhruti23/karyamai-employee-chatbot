"""
Authentication utilities and middleware
"""
from datetime import datetime, timedelta
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import JWTError, jwt
from passlib.context import CryptContext
from sqlmodel import Session, select

from config import SECRET_KEY, ALGORITHM, ACCESS_TOKEN_EXPIRE_MINUTES
from database import get_session
from models.auth import User

# Password hashing context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# HTTP Bearer for token extraction - auto_error=False to debug
security = HTTPBearer(auto_error=False)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash."""
    return plain_password.upper().strip() == hashed_password.upper().strip()


def get_password_hash(password: str) -> str:
    """Hash a password."""
    return pwd_context.hash(password)


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Create a JWT access token."""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def decode_access_token(token: str) -> Optional[dict]:
    """Decode and verify a JWT access token."""
    try:
        # Add 60 seconds leeway for clock skew
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM], options={"leeway": 60})
        return payload
    except JWTError:
        print("DEBUG AUTH: JWT Decode Error")
        return None


def authenticate_user(session: Session, password: str) -> Optional[User]:
    """Authenticate user by password (demo: password matches user code)."""
    upper_password = password.upper().strip()
    # Find user with this password
    statement = select(User).where(User.password == upper_password)
    user = session.exec(statement).first()
    return user


def get_user_by_id(session: Session, user_id: str) -> Optional[User]:
    """Get user by ID."""
    return session.get(User, user_id)


async def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(security),
    session: Session = Depends(get_session)
) -> User:
    """Dependency to get the current authenticated user from JWT token."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    if not credentials:
        print("DEBUG AUTH: No credentials provided in header")
        raise credentials_exception
    
    token = credentials.credentials
    # print(f"DEBUG AUTH: Token received: {token[:10]}...")
    # Add leeway for clock drift
    payload = decode_access_token(token)
    
    if payload is None:
        print("DEBUG AUTH: Payload is None (Invalid Token)")
        raise credentials_exception
    
    user_id: str = payload.get("sub")
    if user_id is None:
        print("DEBUG AUTH: user_id not in payload")
        raise credentials_exception
    
    user = get_user_by_id(session, user_id)
    if user is None:
        print(f"DEBUG AUTH: User {user_id} not found in DB")
        raise credentials_exception
    
    return user


async def get_current_manager(current_user: User = Depends(get_current_user)) -> User:
    """Dependency to ensure current user is a manager or admin."""
    if current_user.role not in ["manager", "admin"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only managers or administrators can perform this action"
        )
    return current_user


async def get_account_manager(current_user: User = Depends(get_current_user)) -> User:
    """Dependency to ensure current user is an account manager (Finance) or admin.
    Used for expense approvals and financial operations."""
    is_finance_dept = current_user.department in ["Finance", "Accounts"]
    is_manager_or_admin = current_user.role in ["manager", "admin"]
    
    if not (is_finance_dept and is_manager_or_admin) and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: Account Managers only"
        )
    return current_user


async def get_admin_only(current_user: User = Depends(get_current_user)) -> User:
    """Dependency to ensure current user is an admin.
    Used for admin-only operations like user management."""
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: Administrators only"
        )
    return current_user


async def get_admin_or_manager(current_user: User = Depends(get_current_user)) -> User:
    """Dependency to ensure current user is an admin or manager.
    Used for operations that require elevated privileges."""
    if current_user.role not in ["admin", "manager"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: Administrators or Managers only"
        )
    return current_user


async def get_optional_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(HTTPBearer(auto_error=False)),
    session: Session = Depends(get_session)
) -> Optional[User]:
    """Dependency to optionally get the current user (for public endpoints)."""
    if credentials is None:
        return None
    
    token = credentials.credentials
    payload = decode_access_token(token)
    
    if payload is None:
        return None
    
    user_id: str = payload.get("sub")
    if user_id is None:
        return None
    
    return get_user_by_id(session, user_id)

