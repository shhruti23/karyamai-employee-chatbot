
import uuid
from sqlmodel import Session, select
from database import engine
from models.employee import Employee
from models.auth import User

def fix_data_integrity():
    with Session(engine) as session:
        print("Starting data integrity fix...")
        
        # 1. Ensure Sarah Connor exists as an Employee
        sarah_email = "sarah.connor@karyam.ai"
        sarah = session.exec(select(Employee).where(Employee.email == sarah_email)).first()
        
        if not sarah:
            print("Creating Employee record for Sarah Connor...")
            sarah = Employee(
                id=str(uuid.uuid4()),
                name="Sarah Connor",
                email=sarah_email,
                role="manager",
                department="Accounts",
                position="Accounts Manager",
                status="available",
                workload_level="medium",
                workload_percentage=80
            )
            session.add(sarah)
            session.commit()
            session.refresh(sarah)
        else:
            print(f"Sarah Connor already exists as Employee (ID: {sarah.id})")
            
        # 2. Update Alex Chen and others to have Sarah as manager
        # We need to find employees that correspond to the Accounts Users
        accounts_emails = [
            "alex.chen@karyam.ai",
            "maria.garcia@karyam.ai",
            "james.wilson@karyam.ai"
        ]
        
        for email in accounts_emails:
            emp = session.exec(select(Employee).where(Employee.email == email)).first()
            if emp:
                print(f"Updating manager for {emp.name} ({email})...")
                # Also force update their department to Accounts to match User persona
                emp.department = "Accounts" 
                emp.manager_id = sarah.id
                session.add(emp)
            else:
                print(f"Warning: No Employee record found for {email}")
                # Optional: Create them if missing? 
                # For now, let's assume they exist from seed data (Alex, Maria, James are in EMPLOYEES)

        # 3. List all leaves and fix their manager_id if it's broken
        from models.leave import LeaveRequest
        leaves = session.exec(select(LeaveRequest)).all()
        for leave in leaves:
            if not leave.manager_id:
                print(f"Fixing leave {leave.id} (Employee: {leave.employee_name})")
                emp = session.exec(select(Employee).where(Employee.id == leave.employee_id)).first()
                if emp and emp.manager_id:
                    leave.manager_id = emp.manager_id
                    session.add(leave)
        
        session.commit()
        print("Fix complete.")

if __name__ == "__main__":
    fix_data_integrity()
