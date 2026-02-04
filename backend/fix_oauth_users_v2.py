"""Fix OAuth users v2: Link Google emails to seeded users"""
from sqlmodel import Session, select, delete
from database import engine
from models.auth import User

def fix_oauth_users_v2():
    with Session(engine) as session:
        print("Starting V2 Fix...")

        # 1. Delete conflicting OAuth users (those created with google_ IDs)
        # We only want to keep the seeded users (AM1, HRM1, etc) and map emails to them
        statements = select(User).where(User.id.startswith("google_") | User.id.startswith("microsoft_"))
        oauth_users = session.exec(statements).all()
        for u in oauth_users:
            print(f"Deleting conflicting user: {u.id} ({u.email})")
            session.delete(u)
        
        # 2. Update seeded users to use real Google emails
        # AM1 -> Accounts Manager
        am1 = session.exec(select(User).where(User.id == "AM1")).first()
        if am1:
            print(f"Updating AM1 email from {am1.email} to accounthead@deepsoft.io")
            am1.email = "accounthead@deepsoft.io"
            am1.name = "Accounts Manager"
            am1.department = "Accounts"
            am1.role = "manager"
            session.add(am1)
            
        # HRM1 -> HR Manager
        hrm1 = session.exec(select(User).where(User.id == "HRM1")).first()
        if hrm1:
            print(f"Updating HRM1 email from {hrm1.email} to hrmanager@deepsoft.io")
            hrm1.email = "hrmanager@deepsoft.io"
            hrm1.name = "HR Manager"
            hrm1.department = "HR"
            hrm1.role = "manager"
            session.add(hrm1)
            
        # AE1 -> Accounts Employee
        ae1 = session.exec(select(User).where(User.id == "AE1")).first()
        if ae1:
            print(f"Updating AE1 email from {ae1.email} to employee@deepsoft.io")
            ae1.email = "employee@deepsoft.io"
            ae1.name = "Accounts Employee"
            ae1.department = "Accounts"
            ae1.role = "employee"
            session.add(ae1)
            
        # HRE1 -> HR Employee
        hre1 = session.exec(select(User).where(User.id == "HRE1")).first()
        if hre1:
            print(f"Updating HRE1 email from {hre1.email} to hremployee@deepsoft.io")
            hre1.email = "hremployee@deepsoft.io"
            hre1.name = "HR Employee"
            hre1.department = "HR"
            hre1.role = "employee"
            session.add(hre1)

        session.commit()
        print("V2 Fix Complete! Google Login should now map to seeded users.")

if __name__ == "__main__":
    fix_oauth_users_v2()
