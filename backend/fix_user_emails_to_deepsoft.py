"""
Fix user emails to use the correct @deepsoft.io emails
This script updates the database users to match the mock_data.py definitions
"""
from sqlmodel import Session, select
from database import engine, create_db_and_tables
from models.auth import User

# The correct user data from mock_data.py that you defined
CORRECT_USERS = [
    {
        "id": "admin1",
        "name": "IT Administrator",
        "email": "itadmin@deepsoft.io",
        "role": "admin",
        "department": "Admin",
        "position": "System Administrator",
        "avatar": "https://ui-avatars.com/api/?name=IT+Admin&background=dc2626&color=fff",
        "password": "ABC123"
    },
    {
        "id": "am1",
        "name": "Accounts Manager",
        "email": "accounthead@deepsoft.io",
        "role": "manager",
        "department": "Accounts",
        "position": "Accounts Manager",
        "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
        "password": "AM1"
    },
    {
        "id": "ae1",
        "name": "Accounts Employee 1",
        "email": "employee@deepsoft.io",
        "role": "employee",
        "department": "Accounts",
        "position": "Senior Accountant",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
        "password": "AE1"
    },
    {
        "id": "ae2",
        "name": "Accounts Employee 2",
        "email": "employee2@deepsoft.io",
        "role": "employee",
        "department": "Accounts",
        "position": "Financial Analyst",
        "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
        "password": "AE2"
    },
    {
        "id": "ae3",
        "name": "Accounts Employee 3",
        "email": "employee3@deepsoft.io",
        "role": "employee",
        "department": "Accounts",
        "position": "Accounts Clerk",
        "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
        "password": "AE3"
    },
    {
        "id": "hrm1",
        "name": "HR Manager",
        "email": "hrmanager@deepsoft.io",
        "role": "manager",
        "department": "HR",
        "position": "HR Director",
        "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop",
        "password": "HRM1"
    },
    {
        "id": "hre1",
        "name": "HR Employee 1",
        "email": "hremployee@deepsoft.io",
        "role": "employee",
        "department": "HR",
        "position": "Recruitment Specialist",
        "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
        "password": "HRE1"
    }
]


def fix_users():
    """Update or create users with correct email addresses"""
    create_db_and_tables()
    
    with Session(engine) as session:
        # First, remove any OAuth users with duplicate emails that we're about to create
        for user_data in CORRECT_USERS:
            # Check for OAuth users with the same email
            email = user_data["email"]
            statement = select(User).where(User.email == email)
            existing = session.exec(statement).all()
            for existing_user in existing:
                if existing_user.id != user_data["id"]:
                    print(f"Removing duplicate OAuth user: {existing_user.id} ({existing_user.email})")
                    session.delete(existing_user)
            
        session.commit()
        
        # Now update or create the correct users
        for user_data in CORRECT_USERS:
            user = session.get(User, user_data["id"])
            if user:
                # Update existing user
                print(f"Updating user {user.id}: {user.email} -> {user_data['email']}")
                user.name = user_data["name"]
                user.email = user_data["email"]
                user.role = user_data["role"]
                user.department = user_data["department"]
                user.password = user_data["password"]
                user.avatar = user_data.get("avatar")
                session.add(user)
            else:
                # Create new user
                print(f"Creating user {user_data['id']}: {user_data['email']}")
                new_user = User(
                    id=user_data["id"],
                    name=user_data["name"],
                    email=user_data["email"],
                    role=user_data["role"],
                    department=user_data["department"],
                    password=user_data["password"],
                    avatar=user_data.get("avatar")
                )
                session.add(new_user)
        
        session.commit()
        
        # Verify the changes
        print("\n--- Current Users in Database ---")
        users = session.exec(select(User)).all()
        for u in users:
            print(f"{u.id}: {u.email} | role={u.role} | dept={u.department} | pass={u.password}")


if __name__ == "__main__":
    fix_users()
