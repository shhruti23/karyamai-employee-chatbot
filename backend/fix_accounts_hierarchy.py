
from sqlmodel import Session, select
from database import engine
from models.employee import Employee
from models.attendance import AttendanceRegularizationRequest

def fix_accounts_hierarchy():
    with Session(engine) as session:
        # 1. Accounts Manager
        am = session.exec(select(Employee).where(Employee.name == "Accounts Manager")).first()
        if not am:
            print("Accounts Manager not found!")
            return

        print(f"Start: Accounts Manager is {am.name} ({am.id})")
        
        # 2. Update Employees
        accounts_employees = session.exec(select(Employee).where(Employee.department == "Accounts", Employee.role != "manager")).all()
        for emp in accounts_employees:
            emp.manager_id = am.id
            session.add(emp)
            print(f" -> Updated {emp.name}'s manager to {am.name}")
            
            # 3. Update Existing Pending Requests for this employee
            pending_reqs = session.exec(select(AttendanceRegularizationRequest).where(
                AttendanceRegularizationRequest.employee_id == str(emp.id),
                AttendanceRegularizationRequest.status == "Pending"
            )).all()
            
            for req in pending_reqs:
                if req.manager_id == "admin":
                    req.manager_id = am.id
                    session.add(req)
                    print(f"   -> Reassigned pending request {req.id} to {am.name}")

        session.commit()
        print("Accounts hierarchy updated successfully.")

if __name__ == "__main__":
    fix_accounts_hierarchy()
