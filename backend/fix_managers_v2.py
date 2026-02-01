
from sqlmodel import Session, select
from database import engine
from models.employee import Employee
from models.auth import User

def debug_and_fix_managers():
    with Session(engine) as session:
        # Get all employees
        employees = session.exec(select(Employee)).all()
        print(f"Total Employees: {len(employees)}")
        
        # Find potential managers (hardcoded for this specific user scenario)
        # Sarah Connor (Accounts Manager) -> ID: am1
        # John Doe (Engineering Manager) -> ID: 5
        
        sarah = session.exec(select(Employee).where(Employee.email == "sarah.connor@karyam.ai")).first()
        john = session.exec(select(Employee).where(Employee.email == "john.doe@karyam.ai")).first()
        
        print(f"Sarah (Manager): {sarah.id if sarah else 'Not Found'}")
        print(f"John (Manager): {john.id if john else 'Not Found'}")
        
        for emp in employees:
            print(f"Checking {emp.name} ({emp.department}, Role: {emp.role})... Current Manager ID: {emp.manager_id}")
            
            # Logic to assign manager if missing
            new_manager_id = None
            
            if emp.role == "manager":
                continue # Managers might not have managers in this simple system
                
            if emp.department == "Accounts" and sarah and emp.id != sarah.id:
                new_manager_id = sarah.id
            elif (emp.department == "Engineering" or emp.department == "Dev") and john and emp.id != john.id:
                new_manager_id = john.id
            
            # Fallback for Alex Chen (since he is the main test user)
            if emp.email == "alex.chen@karyam.ai" and sarah:
                 new_manager_id = sarah.id

            if new_manager_id and emp.manager_id != new_manager_id:
                print(f"  -> Assigning manager {new_manager_id} to {emp.name}")
                emp.manager_id = new_manager_id
                session.add(emp)
        
        session.commit()
        print("Manager assignment complete.")

if __name__ == "__main__":
    debug_and_fix_managers()
