
from sqlmodel import Session, select
from database import engine
from models.employee import Employee

def set_managers():
    with Session(engine) as session:
        # Find John Doe (Engineering Manager)
        john = session.exec(select(Employee).where(Employee.email == "john.doe@karyam.ai")).first()
        sarah = session.exec(select(Employee).where(Employee.email == "sarah.connor@karyam.ai")).first()

        if not john and not sarah:
            print("Manager records not found.")
            return

        employees = session.exec(select(Employee)).all()
        count = 0
        for emp in employees:
            # Skip if self is manager
            if (john and emp.id == john.id) or (sarah and emp.id == sarah.id):
                continue
                
            # Assign Sarah to Accounts people
            if sarah and emp.department == "Accounts":
                emp.manager_id = sarah.id
                session.add(emp)
                count += 1
            # Assign John to Engineering people
            elif john and emp.department == "Engineering":
                 emp.manager_id = john.id
                 session.add(emp)
                 count += 1
            # Fallback: Assign John as default manager for testing if no department match (or just leave None)
            elif john and not emp.manager_id: 
                 emp.manager_id = john.id
                 session.add(emp)
                 count += 1
        
        session.commit()
        print(f"Updated {count} employees with manager_id.")

if __name__ == "__main__":
    set_managers()
