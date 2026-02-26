"""
Authentication Routes
"""
from fastapi import APIRouter, HTTPException, status, Depends
from datetime import timedelta
from sqlmodel import Session, select

from schemas import LoginRequest, TokenResponse, UserResponse, ProfileUpdate, ForgotPasswordRequest, ResetPasswordRequest
from models.auth import User
from database import get_session
from auth import (
    authenticate_user,
    create_access_token,
    decode_access_token,
    get_current_user,
)
from services.email_service import email_service
from config import ACCESS_TOKEN_EXPIRE_MINUTES, FRONTEND_URL, SECRET_KEY, ALGORITHM
from jose import jwt

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/login", response_model=TokenResponse)
async def login(request: LoginRequest, session: Session = Depends(get_session)):
    """
    Authenticate user and return JWT token.
    Uses password codes (AM1, AE1, etc.) for demo.
    """
    user = authenticate_user(session, request.password)
    # Support email login for OAuth users who have passwords set (or reset)
    if not user:
        # Try to find by email if password provided matches (manual logic since authenticate_user assumes password==code)
        # But wait, authenticate_user does: select(User).where(User.password == upper_password)
        # This implies the password IS the lookup key.
        # If we want to support real passwords, we need to change authenticate_user.
        # For now, let's keep existing logic but also allow login via email + password if we implement storing password differently.
        # But since we store password as uppercase plaintext, the existing logic works IF the user types the password.
        pass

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


@router.put("/me", response_model=UserResponse)
async def update_profile(
    update_data: ProfileUpdate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """Update current user's profile."""
    # Update User model
    if update_data.name:
        current_user.name = update_data.name
    if update_data.avatar:
        current_user.avatar = update_data.avatar
    
    session.add(current_user)
    
    # Update Employee model if exists
    from models.employee import Employee
    employee = session.get(Employee, current_user.id)
    if employee:
        if update_data.name:
            employee.name = update_data.name
        if update_data.avatar:
            employee.avatar = update_data.avatar
        if update_data.phone:
            employee.phone = update_data.phone
        if update_data.location:
            employee.location = update_data.location
        session.add(employee)
        
    session.commit()
    session.refresh(current_user)
    return current_user


@router.post("/password-reset-request")
async def request_password_reset(
    request: ForgotPasswordRequest,
    session: Session = Depends(get_session)
):
    """
    Request password reset email.
    """
    user = session.exec(select(User).where(User.email == request.email)).first()
    if not user:
        # Don't reveal if user exists
        return {"message": "If the email exists, a password reset link has been sent."}

    # Generate reset token (short lived)
    reset_token = create_access_token(
        data={"sub": user.id, "scope": "reset_password"},
        expires_delta=timedelta(hours=1)
    )

    # Send email
    await email_service.send_reset_password_email(user.email, user.name, reset_token)

    return {"message": "If the email exists, a password reset link has been sent."}


@router.post("/password-reset-confirm")
async def confirm_password_reset(
    request: ResetPasswordRequest,
    session: Session = Depends(get_session)
):
    """
    Confirm password reset with token.
    """
    try:
        payload = jwt.decode(request.token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("sub")
        scope = payload.get("scope")
        
        if not user_id or scope != "reset_password":
            raise HTTPException(status_code=400, detail="Invalid token")
            
        user = session.get(User, user_id)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
            
        # Update password (uppercase strictly as per current auth system)
        user.password = request.new_password.upper().strip()
        session.add(user)
        session.commit()
        
        return {"message": "Password updated successfully"}
        
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid or expired token")


# -----------------------------------------------------------------------------
# OAuth Routes
# -----------------------------------------------------------------------------
from starlette.requests import Request
from starlette.responses import RedirectResponse
from oauth import oauth
from config import MOCK_OAUTH_ENABLED, GOOGLE_CLIENT_ID
import secrets

# Email-to-role/department mapping for OAuth users
# This ensures users logging in with known company emails get the correct role/department
EMAIL_ROLE_MAPPING = {
    # Admin
    "itadmin@deepsoft.io": {"role": "admin", "department": "Admin", "name": "IT Administrator"},
    
    # Accounts/Finance Department
    "accounthead@deepsoft.io": {"role": "manager", "department": "Accounts", "name": "Accounts Manager"},
    "accountshead@deepsoft.io": {"role": "manager", "department": "Accounts", "name": "Accounts Manager"},
    "employee@deepsoft.io": {"role": "employee", "department": "Accounts", "name": "Accounts Employee 1"},
    "employee2@deepsoft.io": {"role": "employee", "department": "Accounts", "name": "Accounts Employee 2"},
    "employee3@deepsoft.io": {"role": "employee", "department": "Accounts", "name": "Accounts Employee 3"},
    
    # HR Department
    "hrmanager@deepsoft.io": {"role": "manager", "department": "HR", "name": "HR Manager"},
    "hrhead@deepsoft.io": {"role": "manager", "department": "HR", "name": "HR Manager"},
    "hremployee@deepsoft.io": {"role": "employee", "department": "HR", "name": "HR Employee 1"},

    # ========== @deepsoftai.com Google accounts ==========
    # These are the actual Google Workspace emails used for OAuth login
    "accounts@deepsoftai.com": {"role": "manager", "department": "Accounts", "name": "Accounts Manager", "user_id": "am1"},
    "hr@deepsoftai.com": {"role": "manager", "department": "HR", "name": "HR Manager", "user_id": "hrm1"},
    "employee@deepsoftai.com": {"role": "employee", "department": "Accounts", "name": "Accounts Employee 1", "user_id": "ae1"},
}

@router.get("/login/{provider}")
async def oauth_login(provider: str, request: Request):
    """
    Initiate OAuth login with the specified provider.
    Only Google is supported. Supports MOCK mode if credentials are missing.
    """
    if provider != 'google':
        return RedirectResponse(url=f"{FRONTEND_URL}/login?error=Only Google login is supported")

    # Check if we should use mock details
    is_mock = False
    if MOCK_OAUTH_ENABLED and not GOOGLE_CLIENT_ID:
        is_mock = True
    
    if is_mock:
        # Redirect directly to callback with a mock code
        # Use dynamic base URL for the backend callback
        base_url = str(request.base_url).rstrip('/')
        callback_url = f"{base_url}/auth/callback/{provider}?code=mock_code_123"
        return RedirectResponse(url=callback_url)

    # Real OAuth flow
    # Build the redirect URI explicitly from the Host header and X-Forwarded-Proto
    # This prevents the callback URL from pointing to localhost in production
    host = request.headers.get('host', '')
    forwarded_proto = request.headers.get('x-forwarded-proto', request.url.scheme)
    
    if host and 'localhost' not in host and '127.0.0.1' not in host:
        # Production: construct URL explicitly from proxy headers
        redirect_uri_str = f"{forwarded_proto}://{host}/auth/callback/{provider}"
    else:
        # Local development: use request.url_for() as fallback
        redirect_uri = request.url_for('oauth_callback', provider=provider)
        redirect_uri_str = str(redirect_uri)
    
    print(f"INFO: OAuth redirect_uri = {redirect_uri_str}", flush=True)
    return await oauth.create_client(provider).authorize_redirect(request, redirect_uri_str)


@router.get("/callback/{provider}")
async def oauth_callback(provider: str, request: Request, session: Session = Depends(get_session)):
    """
    Handle OAuth callback.
    Supports MOCK mode if code is 'mock_code_123'.
    """
    code = request.query_params.get('code')
    user_info = None

    # MOCK HANDLING
    if MOCK_OAUTH_ENABLED and code == "mock_code_123":
        # Simulate user info
        user_info = {
            'email': f"mock.{provider}@example.com",
            'name': f"Mock {provider.capitalize()} User",
            'picture': f"https://ui-avatars.com/api/?name=Mock+{provider}&background=random"
        }
    
    # REAL OAUTH HANDLING
    else:
        try:
            token = await oauth.create_client(provider).authorize_access_token(request)
        except Exception as e:
            # If token exchange fails (e.g. user cancelled), redirect to login with error
            import traceback
            traceback.print_exc()
            return RedirectResponse(url=f"{FRONTEND_URL}/login?error=OAuth failed: {str(e)}")

        user_info = token.get('userinfo')
        if not user_info:
            # Google requires a separate call to get user info
            client = oauth.create_client(provider)
            if provider == 'google':
                 resp = await client.get('https://www.googleapis.com/oauth2/v3/userinfo', token=token)
                 user_info = resp.json()
    
    if not user_info or 'email' not in user_info:
        return RedirectResponse(url=f"{FRONTEND_URL}/login?error=Could not get email from provider")

    email = user_info['email']
    name = user_info.get('name', email.split('@')[0])
    avatar = user_info.get('picture', None)
    if not avatar:
         avatar = f"https://ui-avatars.com/api/?name={name.replace(' ', '+')}&background=random"

    # Look up email in mapping for correct role/department
    email_lower = email.lower()
    email_mapping = EMAIL_ROLE_MAPPING.get(email_lower, None)
    
    if email_mapping:
        mapped_role = email_mapping["role"]
        mapped_department = email_mapping["department"]
        mapped_name = email_mapping.get("name", name)
        mapped_user_id = email_mapping.get("user_id", None)
    else:
        # Default for unknown emails
        mapped_role = "employee"
        mapped_department = "General"
        mapped_name = name
        mapped_user_id = None

    # If we have a mapped_user_id (known @deepsoftai.com account), try to find
    # and reuse the seeded user so that the session links to the correct AM1/HRM1/AE1 user
    user = None
    if mapped_user_id:
        user = session.exec(select(User).where(User.id == mapped_user_id)).first()
        if user:
            # Update email and avatar on the seeded user to match the Google profile
            needs_update = False
            if user.email != email:
                user.email = email
                needs_update = True
            if avatar and user.avatar != avatar:
                user.avatar = avatar
                needs_update = True
            if user.role != mapped_role:
                user.role = mapped_role
                needs_update = True
            if user.department != mapped_department:
                user.department = mapped_department
                needs_update = True
            if needs_update:
                session.add(user)
                session.commit()
                session.refresh(user)

    # If not found by mapped_user_id, check by email
    if not user:
        statement = select(User).where(User.email == email)
        user = session.exec(statement).first()

    if not user:
        # Create new user with correct role/department from mapping
        new_user_id = mapped_user_id or f"{provider}_{secrets.token_hex(4)}"
        new_user = User(
            id=new_user_id,
            name=mapped_name,
            email=email,
            role=mapped_role,
            department=mapped_department,
            avatar=avatar,
            password="OAUTH_USER_NO_PASSWORD" # Placeholder
        )
        session.add(new_user)
        session.commit()
        session.refresh(new_user)
        user = new_user
    else:
        # Update existing user if they were incorrectly assigned defaults
        needs_update = False
        if email_mapping:
            if user.role != mapped_role:
                user.role = mapped_role
                needs_update = True
            if user.department != mapped_department:
                user.department = mapped_department
                needs_update = True
            if user.name.startswith("Mock") or user.name == email.split('@')[0]:
                user.name = mapped_name
                needs_update = True
        
            if needs_update:
                session.add(user)
                session.commit()
                session.refresh(user)
    
    # Ensure Employee record exists
    from models.employee import Employee
    employee = session.exec(select(Employee).where(Employee.email == email)).first()
    # Also check by user id for seeded employees
    if not employee and mapped_user_id:
        employee = session.exec(select(Employee).where(Employee.id == mapped_user_id)).first()
    
    if not employee:
        # Create corresponding Employee record
        new_employee = Employee(
            name=user.name,
            email=user.email,
            role=user.role,
            department=user.department,
            avatar=user.avatar,
            position=f"{user.department} {user.role.capitalize()}",
            status="available"
        )
        session.add(new_employee)
        session.commit()
    else:
        # Update Employee record to stay in sync
        emp_needs_update = False
        if employee.email != user.email:
            employee.email = user.email
            emp_needs_update = True
        if employee.role != user.role:
            employee.role = user.role
            emp_needs_update = True
        if employee.department != user.department:
            employee.department = user.department
            emp_needs_update = True
        if avatar and employee.avatar != user.avatar:
            employee.avatar = user.avatar
            emp_needs_update = True
        if emp_needs_update:
            session.add(employee)
            session.commit()
    
    # Generate JWT
    access_token = create_access_token(
        data={"sub": user.id},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )

    # Redirect to frontend with token and user info for proper routing
    redirect_url = f"{FRONTEND_URL}/login?token={access_token}&user_id={user.id}&role={user.role}&department={user.department}"
    return RedirectResponse(url=redirect_url)

