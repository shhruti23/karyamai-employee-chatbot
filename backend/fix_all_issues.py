import sys
import os

# Add the current directory to sys.path so we can import app modules
sys.path.append(os.getcwd())

from sqlmodel import Session, select
from database import engine
from models.auth import User
from models.employee import Employee
from models.document import Document
import seed_documents as seed_module
import uuid
import datetime

def sync_users_to_employees():
    print("Syncing Users to Employees...")
    with Session(engine) as session:
        users = session.exec(select(User)).all()
        for user in users:
            employee = session.exec(select(Employee).where(Employee.email == user.email)).first()
            if not employee:
                print(f"Creating Employee record for User: {user.email}")
                new_employee = Employee(
                    id=str(uuid.uuid4()),
                    name=user.name,
                    email=user.email,
                    role=user.role,
                    department=user.department,
                    position=user.position,
                    avatar=user.avatar,
                    status="available",
                    workload_level="medium",
                    attendance_percentage=100.0
                )
                session.add(new_employee)
            else:
                print(f"Employee record exists for User: {user.email}")
        
        session.commit()
    print("User-Employee Sync Complete.")

def seed_docs():
    print("Seeding Documents via existing script logic...")
    seed_module.seed_documents()
    print("Documents Seeded.")

if __name__ == "__main__":
    sync_users_to_employees()
    seed_docs()
